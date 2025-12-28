import type { Transaction } from "@/lib/types";

/**
 * Converts an array of objects to a CSV string.
 * @param data Array of objects to convert.
 * @returns The CSV string.
 */
function convertToCSV(data: any[]): string {
  if (data.length === 0) {
    return "";
  }
  const headers = Object.keys(data[0]);
  const csvRows = [headers.join(",")];

  for (const row of data) {
    const values = headers.map(header => {
      const escaped = ('' + row[header]).replace(/"/g, '\\"');
      return `"${escaped}"`;
    });
    csvRows.push(values.join(","));
  }

  return csvRows.join("\n");
}

/**
 * Triggers a browser download of a CSV file.
 * @param data The array of transaction objects to download.
 * @param filename The name of the file to be downloaded.
 */
export function downloadToCSV(data: Transaction[], filename: string) {
  const csvString = convertToCSV(data);
  const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });

  const link = document.createElement("a");
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
