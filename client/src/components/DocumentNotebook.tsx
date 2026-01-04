import { useState, useRef, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  Upload,
  FileText,
  Mic,
  Play,
  Trash2,
  FolderOpen,
  Cloud,
  Send,
  Loader2,
  Volume2,
  X,
  FileSpreadsheet,
  File,
  RefreshCw
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface Document {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadedAt: string;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function DocumentNotebook() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [selectedDocs, setSelectedDocs] = useState<string[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [summaryStyle, setSummaryStyle] = useState<"podcast" | "report" | "executive">("podcast");
  const [driveConnected, setDriveConnected] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const fetchDocuments = useCallback(async () => {
    try {
      const response = await fetch("/api/documents/list", {
        credentials: "include"
      });
      const data = await response.json();
      if (data.success) {
        setDocuments(data.documents);
      }
    } catch (error) {
      console.error("Error fetching documents:", error);
    }
  }, []);

  const checkDriveStatus = useCallback(async () => {
    try {
      const response = await fetch("/api/documents/drive/status", {
        credentials: "include"
      });
      const data = await response.json();
      setDriveConnected(data.connected);
    } catch {
      setDriveConnected(false);
    }
  }, []);

  useEffect(() => {
    fetchDocuments();
    checkDriveStatus();
  }, [fetchDocuments, checkDriveStatus]);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    const formData = new FormData();
    
    for (let i = 0; i < files.length; i++) {
      formData.append("files", files[i]);
    }

    try {
      const response = await fetch("/api/documents/upload", {
        method: "POST",
        credentials: "include",
        body: formData
      });
      
      const data = await response.json();
      
      if (data.success) {
        toast.success(`${data.documents.length} documento(s) enviado(s)`);
        fetchDocuments();
      } else {
        toast.error(data.error || "Erro ao enviar arquivos");
      }
    } catch (error) {
      toast.error("Erro ao enviar arquivos");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleDeleteDocument = async (docId: string) => {
    try {
      const response = await fetch(`/api/documents/${docId}`, {
        method: "DELETE",
        credentials: "include"
      });
      
      if (response.ok) {
        setDocuments(docs => docs.filter(d => d.id !== docId));
        setSelectedDocs(sel => sel.filter(id => id !== docId));
        toast.success("Documento removido");
      }
    } catch (error) {
      toast.error("Erro ao remover documento");
    }
  };

  const toggleDocSelection = (docId: string) => {
    setSelectedDocs(prev => 
      prev.includes(docId) 
        ? prev.filter(id => id !== docId)
        : [...prev, docId]
    );
  };

  const selectAllDocs = () => {
    if (selectedDocs.length === documents.length) {
      setSelectedDocs([]);
    } else {
      setSelectedDocs(documents.map(d => d.id));
    }
  };

  const sendQuestion = async () => {
    if (!question.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: question,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setQuestion("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/documents/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          question,
          documentIds: selectedDocs.length > 0 ? selectedDocs : undefined,
          requestAudio: true
        })
      });

      const data = await response.json();

      if (data.success) {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.response,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, assistantMessage]);

        if (data.audio) {
          playAudio(data.audio, data.audioMimeType);
        }
      } else {
        toast.error(data.error || "Erro ao processar pergunta");
      }
    } catch (error) {
      toast.error("Erro de conexao");
    } finally {
      setIsLoading(false);
    }
  };

  const generateSummary = async () => {
    setIsLoading(true);
    setSummary(null);

    try {
      const response = await fetch("/api/documents/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          documentIds: selectedDocs.length > 0 ? selectedDocs : undefined,
          style: summaryStyle,
          requestAudio: true
        })
      });

      const data = await response.json();

      if (data.success) {
        setSummary(data.summary);
        if (data.audio) {
          playAudio(data.audio, data.audioMimeType);
        }
      } else {
        toast.error(data.error || "Erro ao gerar resumo");
      }
    } catch (error) {
      toast.error("Erro de conexao");
    } finally {
      setIsLoading(false);
    }
  };

  const compareDocuments = async () => {
    if (selectedDocs.length < 2) {
      toast.error("Selecione pelo menos 2 documentos para comparar");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/documents/compare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          documentIds: selectedDocs
        })
      });

      const data = await response.json();

      if (data.success) {
        const comparisonMessage: Message = {
          id: Date.now().toString(),
          role: "assistant",
          content: data.comparison,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, comparisonMessage]);
      } else {
        toast.error(data.error || "Erro ao comparar documentos");
      }
    } catch (error) {
      toast.error("Erro de conexao");
    } finally {
      setIsLoading(false);
    }
  };

  const playAudio = (base64Audio: string, mimeType: string) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(`data:${mimeType};base64,${base64Audio}`);
    audioRef.current = audio;
    audio.play().catch(err => console.error("Audio error:", err));
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case "pdf":
        return <FileText className="h-4 w-4 text-red-400" />;
      case "excel":
        return <FileSpreadsheet className="h-4 w-4 text-green-400" />;
      case "csv":
        return <FileSpreadsheet className="h-4 w-4 text-blue-400" />;
      default:
        return <File className="h-4 w-4 text-gray-400" />;
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      <Card className="bg-gray-900 border-gray-700">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-white text-lg">Documentos</CardTitle>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={fetchDocuments}
                className="text-gray-400 hover:text-white"
              >
                <RefreshCw className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            multiple
            accept=".pdf,.xlsx,.xls,.csv,.txt,.md"
            className="hidden"
          />

          <div className="flex gap-2">
            <Button
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              {isUploading ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Upload className="h-4 w-4 mr-2" />
              )}
              Upload
            </Button>
            
            {driveConnected && (
              <Button
                variant="outline"
                className="border-gray-600"
              >
                <Cloud className="h-4 w-4" />
              </Button>
            )}
          </div>

          <div className="text-xs text-gray-500">
            PDF, Excel, CSV, TXT (max 25MB)
          </div>

          <ScrollArea className="h-[300px]">
            <div className="space-y-2">
              {documents.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <FolderOpen className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Nenhum documento</p>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 pb-2 border-b border-gray-700">
                    <Checkbox
                      checked={selectedDocs.length === documents.length && documents.length > 0}
                      onCheckedChange={selectAllDocs}
                    />
                    <span className="text-xs text-gray-400">
                      {selectedDocs.length} de {documents.length} selecionado(s)
                    </span>
                  </div>
                  
                  {documents.map(doc => (
                    <div
                      key={doc.id}
                      className={cn(
                        "flex items-center gap-2 p-2 rounded-lg transition-colors",
                        selectedDocs.includes(doc.id) 
                          ? "bg-green-900/30 border border-green-700" 
                          : "bg-gray-800 hover:bg-gray-750"
                      )}
                    >
                      <Checkbox
                        checked={selectedDocs.includes(doc.id)}
                        onCheckedChange={() => toggleDocSelection(doc.id)}
                      />
                      {getFileIcon(doc.type)}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-white truncate">{doc.name}</p>
                        <p className="text-xs text-gray-500">{formatFileSize(doc.size)}</p>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDeleteDocument(doc.id)}
                        className="text-gray-500 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </>
              )}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2 bg-gray-900 border-gray-700 flex flex-col">
        <CardHeader className="pb-3">
          <Tabs defaultValue="chat" className="w-full">
            <TabsList className="bg-gray-800">
              <TabsTrigger value="chat">Chat</TabsTrigger>
              <TabsTrigger value="summary">Resumo Audio</TabsTrigger>
              <TabsTrigger value="compare">Comparar</TabsTrigger>
            </TabsList>

            <TabsContent value="chat" className="mt-4 flex-1 flex flex-col">
              <ScrollArea className="flex-1 h-[350px] pr-4">
                <div className="space-y-4">
                  {messages.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                      <Mic className="h-12 w-12 mx-auto mb-3 opacity-50" />
                      <p className="text-lg mb-1">Converse com seus documentos</p>
                      <p className="text-sm">Faca perguntas sobre os arquivos enviados</p>
                    </div>
                  ) : (
                    messages.map(msg => (
                      <div
                        key={msg.id}
                        className={cn(
                          "max-w-[85%] p-3 rounded-2xl",
                          msg.role === "user"
                            ? "ml-auto bg-green-600 text-white rounded-br-sm"
                            : "mr-auto bg-gray-700 text-gray-100 rounded-bl-sm"
                        )}
                      >
                        <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                      </div>
                    ))
                  )}
                  {isLoading && (
                    <div className="flex items-center gap-2 text-gray-400">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span className="text-sm">Oliver esta analisando...</span>
                    </div>
                  )}
                </div>
              </ScrollArea>

              <div className="flex gap-2 mt-4">
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendQuestion()}
                  placeholder="Pergunte algo sobre seus documentos..."
                  disabled={isLoading || documents.length === 0}
                  className="flex-1 bg-gray-800 border-gray-700 text-white placeholder-gray-500 rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <Button
                  onClick={sendQuestion}
                  disabled={isLoading || !question.trim() || documents.length === 0}
                  className="h-12 w-12 rounded-full bg-green-600 hover:bg-green-700"
                >
                  {isLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <Send className="h-5 w-5" />
                  )}
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="summary" className="mt-4">
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Badge
                    variant={summaryStyle === "podcast" ? "default" : "outline"}
                    onClick={() => setSummaryStyle("podcast")}
                    className="cursor-pointer"
                  >
                    Podcast
                  </Badge>
                  <Badge
                    variant={summaryStyle === "report" ? "default" : "outline"}
                    onClick={() => setSummaryStyle("report")}
                    className="cursor-pointer"
                  >
                    Relatorio
                  </Badge>
                  <Badge
                    variant={summaryStyle === "executive" ? "default" : "outline"}
                    onClick={() => setSummaryStyle("executive")}
                    className="cursor-pointer"
                  >
                    Executivo
                  </Badge>
                </div>

                <Button
                  onClick={generateSummary}
                  disabled={isLoading || documents.length === 0}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Play className="h-4 w-4 mr-2" />
                  )}
                  Gerar Resumo em Audio
                </Button>

                {summary && (
                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Volume2 className="h-5 w-5 text-green-400" />
                      <span className="text-white font-medium">Resumo</span>
                    </div>
                    <ScrollArea className="h-[250px]">
                      <p className="text-gray-300 text-sm whitespace-pre-wrap">{summary}</p>
                    </ScrollArea>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="compare" className="mt-4">
              <div className="space-y-4">
                <p className="text-gray-400 text-sm">
                  Selecione 2 ou mais documentos na lista a esquerda para comparar.
                </p>

                <Button
                  onClick={compareDocuments}
                  disabled={isLoading || selectedDocs.length < 2}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <FileText className="h-4 w-4 mr-2" />
                  )}
                  Comparar {selectedDocs.length} Documento(s)
                </Button>

                {selectedDocs.length < 2 && (
                  <p className="text-amber-400 text-xs text-center">
                    Selecione pelo menos 2 documentos
                  </p>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardHeader>
      </Card>
    </div>
  );
}
