// Quantrex - Export Utilities
// Funções para exportar dados em PNG, CSV e PDF

import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { saveAs } from 'file-saver';

/**
 * Exporta um elemento HTML como imagem PNG
 */
export async function exportToPNG(
  element: HTMLElement,
  filename: string = 'chart'
): Promise<void> {
  try {
    const canvas = await html2canvas(element, {
      backgroundColor: '#ffffff',
      scale: 2, // Alta resolução
      logging: false,
      useCORS: true,
    });
    
    canvas.toBlob((blob) => {
      if (blob) {
        saveAs(blob, `${filename}.png`);
      }
    }, 'image/png');
  } catch (error) {
    console.error('Erro ao exportar PNG:', error);
    throw error;
  }
}

/**
 * Exporta dados como arquivo CSV
 */
export function exportToCSV(
  data: Record<string, unknown>[],
  filename: string = 'data',
  headers?: string[]
): void {
  if (data.length === 0) {
    return;
  }

  // Usar headers fornecidos ou extrair das chaves do primeiro objeto
  const csvHeaders = headers || Object.keys(data[0]);
  
  // Criar linhas do CSV
  const csvRows = [
    csvHeaders.join(','), // Header row
    ...data.map(row => 
      csvHeaders.map(header => {
        const value = row[header];
        // Escapar valores com vírgulas ou aspas
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value ?? '';
      }).join(',')
    )
  ];

  const csvContent = csvRows.join('\n');
  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
  saveAs(blob, `${filename}.csv`);
}

/**
 * Exporta um elemento HTML como PDF
 */
export async function exportToPDF(
  element: HTMLElement,
  filename: string = 'report',
  options?: {
    title?: string;
    orientation?: 'portrait' | 'landscape';
    includeTimestamp?: boolean;
  }
): Promise<void> {
  const { title, orientation = 'landscape', includeTimestamp = true } = options || {};
  
  try {
    const canvas = await html2canvas(element, {
      backgroundColor: '#ffffff',
      scale: 2,
      logging: false,
      useCORS: true,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation,
      unit: 'mm',
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    
    // Adicionar título se fornecido
    let yOffset = 10;
    if (title) {
      pdf.setFontSize(16);
      pdf.setFont('helvetica', 'bold');
      pdf.text(title, pageWidth / 2, yOffset, { align: 'center' });
      yOffset += 10;
    }

    // Adicionar timestamp
    if (includeTimestamp) {
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(128, 128, 128);
      const timestamp = new Date().toLocaleString('pt-BR');
      pdf.text(`Gerado em: ${timestamp}`, pageWidth / 2, yOffset, { align: 'center' });
      yOffset += 10;
    }

    // Calcular dimensões da imagem mantendo proporção
    const imgWidth = pageWidth - 20; // Margem de 10mm em cada lado
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    
    // Verificar se a imagem cabe na página
    const maxImgHeight = pageHeight - yOffset - 10;
    const finalImgHeight = Math.min(imgHeight, maxImgHeight);
    const finalImgWidth = (finalImgHeight * canvas.width) / canvas.height;

    // Centralizar imagem
    const xOffset = (pageWidth - finalImgWidth) / 2;

    pdf.addImage(imgData, 'PNG', xOffset, yOffset, finalImgWidth, finalImgHeight);

    // Adicionar rodapé
    pdf.setFontSize(8);
    pdf.setTextColor(128, 128, 128);
    pdf.text('Quantrex - Plataforma de Análise de Marketing e Vendas', pageWidth / 2, pageHeight - 5, { align: 'center' });

    pdf.save(`${filename}.pdf`);
  } catch (error) {
    console.error('Erro ao exportar PDF:', error);
    throw error;
  }
}

/**
 * Exporta múltiplos elementos como PDF multi-página
 */
export async function exportMultipleToPDF(
  elements: { element: HTMLElement; title?: string }[],
  filename: string = 'report'
): Promise<void> {
  try {
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    for (let i = 0; i < elements.length; i++) {
      if (i > 0) {
        pdf.addPage();
      }

      const { element, title } = elements[i];
      
      const canvas = await html2canvas(element, {
        backgroundColor: '#ffffff',
        scale: 2,
        logging: false,
        useCORS: true,
      });

      const imgData = canvas.toDataURL('image/png');
      
      let yOffset = 10;
      if (title) {
        pdf.setFontSize(14);
        pdf.setFont('helvetica', 'bold');
        pdf.setTextColor(0, 0, 0);
        pdf.text(title, pageWidth / 2, yOffset, { align: 'center' });
        yOffset += 10;
      }

      const imgWidth = pageWidth - 20;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      const maxImgHeight = pageHeight - yOffset - 15;
      const finalImgHeight = Math.min(imgHeight, maxImgHeight);
      const finalImgWidth = (finalImgHeight * canvas.width) / canvas.height;
      const xOffset = (pageWidth - finalImgWidth) / 2;

      pdf.addImage(imgData, 'PNG', xOffset, yOffset, finalImgWidth, finalImgHeight);

      // Número da página
      pdf.setFontSize(8);
      pdf.setTextColor(128, 128, 128);
      pdf.text(`Página ${i + 1} de ${elements.length}`, pageWidth / 2, pageHeight - 5, { align: 'center' });
    }

    pdf.save(`${filename}.pdf`);
  } catch (error) {
    console.error('Erro ao exportar PDF:', error);
    throw error;
  }
}

/**
 * Formata dados de KPIs para exportação
 */
export function formatKPIsForExport(kpis: {
  title: string;
  value: string | number;
  change?: string;
  target?: string;
}[]): Record<string, unknown>[] {
  return kpis.map(kpi => ({
    Métrica: kpi.title,
    Valor: kpi.value,
    Variação: kpi.change || '-',
    Meta: kpi.target || '-',
  }));
}

/**
 * Formata dados de funil para exportação
 */
export function formatFunnelForExport(funnel: {
  stage: string;
  value: number;
  percentage: number;
}[]): Record<string, unknown>[] {
  return funnel.map(stage => ({
    Etapa: stage.stage,
    Quantidade: stage.value,
    'Taxa (%)': stage.percentage,
  }));
}

/**
 * Formata dados de série temporal para exportação
 */
export function formatTimeSeriesForExport(
  data: Record<string, unknown>[],
  dateKey: string = 'name'
): Record<string, unknown>[] {
  return data.map(item => ({
    Período: item[dateKey],
    ...Object.fromEntries(
      Object.entries(item)
        .filter(([key]) => key !== dateKey)
        .map(([key, value]) => [key.charAt(0).toUpperCase() + key.slice(1), value])
    ),
  }));
}
