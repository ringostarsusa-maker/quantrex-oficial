// Quantrex - Export Menu Component
// Menu dropdown para exportar dados em diferentes formatos

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Download,
  FileImage,
  FileSpreadsheet,
  FileText,
  Loader2,
  Check,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  exportToPNG,
  exportToCSV,
  exportToPDF,
  formatKPIsForExport,
  formatFunnelForExport,
  formatTimeSeriesForExport,
} from '@/lib/export';

interface ExportMenuProps {
  // Referência para o elemento a ser exportado como imagem
  elementRef?: React.RefObject<HTMLElement | null>;
  // Dados para exportação CSV
  data?: Record<string, unknown>[];
  // Nome base do arquivo
  filename?: string;
  // Título para o PDF
  title?: string;
  // Tipo de dados para formatação automática
  dataType?: 'kpis' | 'funnel' | 'timeseries' | 'custom';
  // Variante do botão
  variant?: 'default' | 'outline' | 'ghost';
  // Tamanho do botão
  size?: 'default' | 'sm' | 'lg' | 'icon';
  // Mostrar apenas ícone
  iconOnly?: boolean;
  // Classe CSS adicional
  className?: string;
}

export function ExportMenu({
  elementRef,
  data,
  filename = 'quantrex-export',
  title = 'Relatório Quantrex',
  dataType = 'custom',
  variant = 'outline',
  size = 'default',
  iconOnly = false,
  className = '',
}: ExportMenuProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const [exportFormat, setExportFormat] = useState<'png' | 'csv' | 'pdf'>('png');
  const [customFilename, setCustomFilename] = useState(filename);

  const handleExport = async (format: 'png' | 'csv' | 'pdf') => {
    setIsExporting(true);
    
    try {
      switch (format) {
        case 'png':
          if (elementRef?.current) {
            await exportToPNG(elementRef.current, customFilename);
            toast.success('Imagem exportada com sucesso!', {
              description: `${customFilename}.png foi baixado.`,
            });
          } else {
            toast.error('Elemento não encontrado para exportação');
          }
          break;
          
        case 'csv':
          if (data && data.length > 0) {
            let formattedData = data;
            
            // Formatar dados baseado no tipo
            if (dataType === 'kpis') {
              formattedData = formatKPIsForExport(data as any);
            } else if (dataType === 'funnel') {
              formattedData = formatFunnelForExport(data as any);
            } else if (dataType === 'timeseries') {
              formattedData = formatTimeSeriesForExport(data);
            }
            
            exportToCSV(formattedData, customFilename);
            toast.success('Dados exportados com sucesso!', {
              description: `${customFilename}.csv foi baixado.`,
            });
          } else {
            toast.error('Nenhum dado disponível para exportação');
          }
          break;
          
        case 'pdf':
          if (elementRef?.current) {
            await exportToPDF(elementRef.current, customFilename, {
              title,
              orientation: 'landscape',
              includeTimestamp: true,
            });
            toast.success('PDF exportado com sucesso!', {
              description: `${customFilename}.pdf foi baixado.`,
            });
          } else {
            toast.error('Elemento não encontrado para exportação');
          }
          break;
      }
    } catch (error) {
      console.error('Erro na exportação:', error);
      toast.error('Erro ao exportar', {
        description: 'Ocorreu um erro durante a exportação. Tente novamente.',
      });
    } finally {
      setIsExporting(false);
      setShowDialog(false);
    }
  };

  const handleQuickExport = (format: 'png' | 'csv' | 'pdf') => {
    setExportFormat(format);
    setCustomFilename(filename);
    handleExport(format);
  };

  const handleAdvancedExport = () => {
    setShowDialog(true);
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant={variant} 
            size={size} 
            className={`gap-2 ${className}`}
            disabled={isExporting}
          >
            {isExporting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            {!iconOnly && (isExporting ? 'Exportando...' : 'Exportar')}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          {elementRef && (
            <DropdownMenuItem onClick={() => handleQuickExport('png')} className="gap-2 cursor-pointer">
              <FileImage className="w-4 h-4 text-blue-500" />
              Exportar como PNG
            </DropdownMenuItem>
          )}
          
          {data && data.length > 0 && (
            <DropdownMenuItem onClick={() => handleQuickExport('csv')} className="gap-2 cursor-pointer">
              <FileSpreadsheet className="w-4 h-4 text-green-500" />
              Exportar como CSV
            </DropdownMenuItem>
          )}
          
          {elementRef && (
            <DropdownMenuItem onClick={() => handleQuickExport('pdf')} className="gap-2 cursor-pointer">
              <FileText className="w-4 h-4 text-red-500" />
              Exportar como PDF
            </DropdownMenuItem>
          )}
          
          <DropdownMenuSeparator />
          
          <DropdownMenuItem onClick={handleAdvancedExport} className="gap-2 cursor-pointer">
            <Download className="w-4 h-4 text-gray-500" />
            Opções avançadas...
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Dialog de opções avançadas */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Opções de Exportação</DialogTitle>
            <DialogDescription>
              Personalize as opções de exportação dos seus dados.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            <div className="space-y-2">
              <Label htmlFor="filename">Nome do arquivo</Label>
              <Input
                id="filename"
                value={customFilename}
                onChange={(e) => setCustomFilename(e.target.value)}
                placeholder="Nome do arquivo"
              />
            </div>
            
            <div className="space-y-3">
              <Label>Formato de exportação</Label>
              <RadioGroup
                value={exportFormat}
                onValueChange={(value) => setExportFormat(value as 'png' | 'csv' | 'pdf')}
                className="space-y-2"
              >
                {elementRef && (
                  <div className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                    <RadioGroupItem value="png" id="png" />
                    <Label htmlFor="png" className="flex items-center gap-3 cursor-pointer flex-1">
                      <FileImage className="w-5 h-5 text-blue-500" />
                      <div>
                        <p className="font-medium">PNG (Imagem)</p>
                        <p className="text-xs text-gray-500">Ideal para compartilhar em apresentações</p>
                      </div>
                    </Label>
                  </div>
                )}
                
                {data && data.length > 0 && (
                  <div className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                    <RadioGroupItem value="csv" id="csv" />
                    <Label htmlFor="csv" className="flex items-center gap-3 cursor-pointer flex-1">
                      <FileSpreadsheet className="w-5 h-5 text-green-500" />
                      <div>
                        <p className="font-medium">CSV (Planilha)</p>
                        <p className="text-xs text-gray-500">Abra no Excel ou Google Sheets</p>
                      </div>
                    </Label>
                  </div>
                )}
                
                {elementRef && (
                  <div className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                    <RadioGroupItem value="pdf" id="pdf" />
                    <Label htmlFor="pdf" className="flex items-center gap-3 cursor-pointer flex-1">
                      <FileText className="w-5 h-5 text-red-500" />
                      <div>
                        <p className="font-medium">PDF (Documento)</p>
                        <p className="text-xs text-gray-500">Relatório completo para impressão</p>
                      </div>
                    </Label>
                  </div>
                )}
              </RadioGroup>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>
              Cancelar
            </Button>
            <Button 
              onClick={() => handleExport(exportFormat)}
              disabled={isExporting}
              className="gap-2 bg-blue-600 hover:bg-blue-700"
            >
              {isExporting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Exportando...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  Exportar
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

// Componente simplificado para exportação rápida de gráficos
interface ChartExportButtonProps {
  chartRef: React.RefObject<HTMLElement>;
  filename?: string;
  title?: string;
}

export function ChartExportButton({ chartRef, filename = 'chart', title }: ChartExportButtonProps) {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    if (!chartRef.current) return;
    
    setIsExporting(true);
    try {
      await exportToPNG(chartRef.current, filename);
      toast.success('Gráfico exportado!');
    } catch (error) {
      toast.error('Erro ao exportar gráfico');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleExport}
      disabled={isExporting}
      className="gap-1.5 text-gray-500 hover:text-gray-700"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Download className="w-4 h-4" />
      )}
      PNG
    </Button>
  );
}
