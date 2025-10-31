// src/components/pdf-viewer-component.jsx
import { useEffect, useRef } from "react";

export default function PdfViewerComponent() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const { NutrientViewer } = window;
    const loggedinUser = "Narashiman";

    // Create a simple blank PDF with one page (750x1000 points) and AcroForm support
    const PDFstub = `%PDF-2.0
%����
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
/AcroForm <<
  /Fields []
  /NeedAppearances true
>>
>>
endobj
2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj
3 0 obj
<<
/Type /Page
/Parent 2 0 R
/MediaBox [0 0 750 1000]
/Resources <<>>
/Annots []
>>
endobj
xref
0 4
0000000000 65535 f
0000000015 00000 n
0000000145 00000 n
0000000204 00000 n
trailer
<<
/Size 4
/Root 1 0 R
>>
startxref
295
%%EOF`;

    const uint8array = new TextEncoder().encode(PDFstub);
    // Create a copy to avoid ArrayBuffer detachment issues in React Strict Mode
    const arrayBuffer = uint8array.buffer.slice(0);

    if (container && NutrientViewer) {
      NutrientViewer.load({
        licenseKey: import.meta.env.VITE_lkey,
        container,
        document: arrayBuffer,
        enableRichText: () => true,
        enableHistory: true,
        enableClipboardActions: true,
        allowLinearizedLoading: true,
        toolbarItems: [
          ...NutrientViewer.defaultToolbarItems,
          { type: "undo" },
          { type: "redo" },
        ],
      })
        .then(async (instance) => {
          // Custom button to add pages - we can all add it programmatically without clicking
          const addpage = [
            {
              type: "custom",
              id: "add-page-button",
              title: "Add Page",
              onPress: async () => {
                try {
                  await instance.applyOperations([
                    {
                      type: "addPage",
                      afterPageIndex: instance.totalPageCount - 1,
                      backgroundColor: new NutrientViewer.Color({
                        r: 255,
                        g: 255,
                        b: 255,
                      }),
                      pageWidth: 750,
                      pageHeight: 1000,
                      rotateBy: 0,
                    },
                  ]);
                  console.log("New page added successfully!");
                } catch (error) {
                  console.error("Failed to add page:", error);
                }
              },
            },
          ];
          instance.setToolbarItems((items) => items.concat(addpage));

          if (loggedinUser === "Narashiman") {
          } else {
            instance.addEventListener("annotations.create", (annotations) => {
              // Assuming we want to flatten annotations on the page where the annotation was added
              const pageIndexes = Array.from(
                new Set(annotations.map((annotation) => annotation.pageIndex)),
              );
              instance
                .applyOperations([
                  { type: "flattenAnnotations", pageIndexes: pageIndexes },
                ])
                .catch((error) => {
                  console.error("Failed to flatten annotations:", error);
                });
            });
          }
          // Sample data
          const chartData = {
            labels: [
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
              "Oct",
              "Nov",
              "Dec",
            ],
            values: [
              0, 30, 32, 38, 35, 33, 40, 45, 30, 35, 60, 50, 70, 80, 90, 100,
            ],
          };

          const chartConfig = {
            x: 100,
            y: 150,
            width: 500,
            height: 300,
            pageIndex: 0,
          };

          const minValue = Math.min(...chartData.values);
          const maxValue = Math.max(...chartData.values);
          const valueRange = maxValue - minValue;
          const xStep = chartConfig.width / (chartData.values.length - 1);

          const scaleY = (value) => {
            const ratio = (value - minValue) / valueRange;
            return (
              chartConfig.y + chartConfig.height - ratio * chartConfig.height
            );
          };

          const annotations = [];

          annotations.push(
            new NutrientViewer.Annotations.LineAnnotation({
              pageIndex: chartConfig.pageIndex,
              startPoint: new NutrientViewer.Geometry.Point({
                x: chartConfig.x,
                y: chartConfig.y,
              }),
              endPoint: new NutrientViewer.Geometry.Point({
                x: chartConfig.x,
                y: chartConfig.y + chartConfig.height,
              }),
              strokeColor: new NutrientViewer.Color({ r: 50, g: 50, b: 50 }),
              strokeWidth: 2,
              boundingBox: new NutrientViewer.Geometry.Rect({
                left: chartConfig.x - 1,
                top: chartConfig.y,
                width: 2,
                height: chartConfig.height,
              }),
            }),
          );

          annotations.push(
            new NutrientViewer.Annotations.LineAnnotation({
              pageIndex: chartConfig.pageIndex,
              startPoint: new NutrientViewer.Geometry.Point({
                x: chartConfig.x,
                y: chartConfig.y + chartConfig.height,
              }),
              endPoint: new NutrientViewer.Geometry.Point({
                x: chartConfig.x + chartConfig.width,
                y: chartConfig.y + chartConfig.height,
              }),
              strokeColor: new NutrientViewer.Color({ r: 50, g: 50, b: 50 }),
              strokeWidth: 2,
              boundingBox: new NutrientViewer.Geometry.Rect({
                left: chartConfig.x,
                top: chartConfig.y + chartConfig.height - 1,
                width: chartConfig.width,
                height: 2,
              }),
            }),
          );

          const dataPoints = chartData.values.map((value, index) => {
            const x = chartConfig.x + index * xStep;
            const y = scaleY(value);
            return new NutrientViewer.Geometry.Point({ x, y });
          });

          annotations.push(
            new NutrientViewer.Annotations.PolylineAnnotation({
              pageIndex: chartConfig.pageIndex,
              points: NutrientViewer.Immutable.List(dataPoints),
              strokeColor: new NutrientViewer.Color({ r: 0, g: 120, b: 215 }),
              strokeWidth: 3,
              boundingBox: new NutrientViewer.Geometry.Rect({
                left: chartConfig.x - 10,
                top: chartConfig.y - 10,
                width: chartConfig.width + 20,
                height: chartConfig.height + 20,
              }),
            }),
          );

          chartData.values.forEach((value, index) => {
            const x = chartConfig.x + index * xStep;
            const y = scaleY(value);

            annotations.push(
              new NutrientViewer.Annotations.EllipseAnnotation({
                pageIndex: chartConfig.pageIndex,
                boundingBox: new NutrientViewer.Geometry.Rect({
                  left: x - 4,
                  top: y - 4,
                  width: 8,
                  height: 8,
                }),
                strokeColor: new NutrientViewer.Color({ r: 0, g: 120, b: 215 }),
                fillColor: new NutrientViewer.Color({ r: 255, g: 255, b: 255 }),
                strokeWidth: 2,
              }),
            );
          });

          chartData.labels.forEach((label, index) => {
            const x = chartConfig.x + index * xStep;

            annotations.push(
              new NutrientViewer.Annotations.TextAnnotation({
                pageIndex: chartConfig.pageIndex,
                text: { format: "plain", value: label },
                boundingBox: new NutrientViewer.Geometry.Rect({
                  left: x - 25,
                  top: chartConfig.y + chartConfig.height + 10,
                  width: 50,
                  height: 20,
                }),
                fontSize: 10,
                fontColor: new NutrientViewer.Color({ r: 0, g: 0, b: 0 }),
                horizontalAlign: "center",
              }),
            );
          });

          const yLabelCount = 5;
          for (let i = 0; i <= yLabelCount; i++) {
            const value = minValue + (valueRange * i) / yLabelCount;
            const y = scaleY(value);

            annotations.push(
              new NutrientViewer.Annotations.TextAnnotation({
                pageIndex: chartConfig.pageIndex,
                text: { format: "plain", value: Math.round(value).toString() },
                boundingBox: new NutrientViewer.Geometry.Rect({
                  left: chartConfig.x - 40,
                  top: y - 10,
                  width: 35,
                  height: 20,
                }),
                fontSize: 9,
                fontColor: new NutrientViewer.Color({ r: 0, g: 0, b: 0 }),
                horizontalAlign: "right",
              }),
            );

            annotations.push(
              new NutrientViewer.Annotations.LineAnnotation({
                pageIndex: chartConfig.pageIndex,
                startPoint: new NutrientViewer.Geometry.Point({
                  x: chartConfig.x,
                  y: y,
                }),
                endPoint: new NutrientViewer.Geometry.Point({
                  x: chartConfig.x + chartConfig.width,
                  y: y,
                }),
                strokeColor: new NutrientViewer.Color({
                  r: 200,
                  g: 200,
                  b: 200,
                }),
                strokeWidth: 1,
                opacity: 0.5,
                boundingBox: new NutrientViewer.Geometry.Rect({
                  left: chartConfig.x - 1,
                  top: y - 1,
                  width: chartConfig.width + 2,
                  height: 2,
                }),
              }),
            );
          }

          chartData.values.forEach((value, index) => {
            const x = chartConfig.x + index * xStep;
            const y = scaleY(value);

            annotations.push(
              new NutrientViewer.Annotations.TextAnnotation({
                pageIndex: chartConfig.pageIndex,
                text: { format: "plain", value: value.toString() },
                boundingBox: new NutrientViewer.Geometry.Rect({
                  left: x - 15,
                  top: y - 25,
                  width: 30,
                  height: 15,
                }),
                fontSize: 9,
                font: "Helvetica-Bold",
                fontColor: new NutrientViewer.Color({ r: 0, g: 120, b: 215 }),
                horizontalAlign: "center",
              }),
            );
          });

          // Add X-axis label
          annotations.push(
            new NutrientViewer.Annotations.TextAnnotation({
              pageIndex: chartConfig.pageIndex,
              text: { format: "plain", value: "Months" },
              boundingBox: new NutrientViewer.Geometry.Rect({
                left: chartConfig.x + chartConfig.width / 2 - 50,
                top: chartConfig.y + chartConfig.height + 50,
                width: 100,
                height: 20,
              }),
              fontSize: 12,
              font: "Helvetica-Bold",
              fontColor: new NutrientViewer.Color({ r: 0, g: 0, b: 0 }),
              horizontalAlign: "center",
            }),
          );

          // Add Y-axis label (rotated text simulated by positioning)
          annotations.push(
            new NutrientViewer.Annotations.TextAnnotation({
              pageIndex: chartConfig.pageIndex,
              text: { format: "plain", value: "Values" },
              boundingBox: new NutrientViewer.Geometry.Rect({
                left: chartConfig.x - 70,
                top: chartConfig.y + chartConfig.height / 2 - 10,
                width: 50,
                height: 20,
              }),
              fontSize: 12,
              font: "Helvetica-Bold",
              fontColor: new NutrientViewer.Color({ r: 0, g: 0, b: 0 }),
              horizontalAlign: "right",
            }),
          );

          // Sample JSON data for table
          const tableData = {
            headers: ["Name", "Department", "Amount", "Date"],
            rows: [
              {
                name: "John Doe",
                department: "Sales",
                amount: "$1,250.00",
                date: "2025-01-15",
              },
              {
                name: "Jane Smith",
                department: "Marketing",
                amount: "$2,100.00",
                date: "2025-01-16",
              },
              {
                name: "Bob Johnson",
                department: "IT",
                amount: "$1,850.00",
                date: "2025-01-17",
              },
              {
                name: "Alice Brown",
                department: "HR",
                amount: "$1,500.00",
                date: "2025-01-18",
              },
            ],
          };

          // Table configuration
          const tableConfig = {
            x: 100,
            y: 600,
            columnWidths: [120, 120, 100, 100],
            rowHeight: 30,
            headerHeight: 35,
            pageIndex: 0,
          };

          const totalWidth = tableConfig.columnWidths.reduce(
            (sum, width) => sum + width,
            0,
          );

          // Draw table header
          let currentX = tableConfig.x;

          // Header background (using a filled rectangle approximation with lines)
          for (let i = 0; i <= tableConfig.columnWidths.length; i++) {
            annotations.push(
              new NutrientViewer.Annotations.LineAnnotation({
                pageIndex: tableConfig.pageIndex,
                startPoint: new NutrientViewer.Geometry.Point({
                  x: currentX,
                  y: tableConfig.y,
                }),
                endPoint: new NutrientViewer.Geometry.Point({
                  x: currentX,
                  y: tableConfig.y + tableConfig.headerHeight,
                }),
                strokeColor: new NutrientViewer.Color({ r: 0, g: 0, b: 0 }),
                strokeWidth: 2,
                boundingBox: new NutrientViewer.Geometry.Rect({
                  left: currentX - 1,
                  top: tableConfig.y,
                  width: 2,
                  height: tableConfig.headerHeight,
                }),
              }),
            );
            if (i < tableConfig.columnWidths.length) {
              currentX += tableConfig.columnWidths[i];
            }
          }

          // Header top line
          annotations.push(
            new NutrientViewer.Annotations.LineAnnotation({
              pageIndex: tableConfig.pageIndex,
              startPoint: new NutrientViewer.Geometry.Point({
                x: tableConfig.x,
                y: tableConfig.y,
              }),
              endPoint: new NutrientViewer.Geometry.Point({
                x: tableConfig.x + totalWidth,
                y: tableConfig.y,
              }),
              strokeColor: new NutrientViewer.Color({ r: 0, g: 0, b: 0 }),
              strokeWidth: 2,
              boundingBox: new NutrientViewer.Geometry.Rect({
                left: tableConfig.x,
                top: tableConfig.y - 1,
                width: totalWidth,
                height: 2,
              }),
            }),
          );

          // Header bottom line
          annotations.push(
            new NutrientViewer.Annotations.LineAnnotation({
              pageIndex: tableConfig.pageIndex,
              startPoint: new NutrientViewer.Geometry.Point({
                x: tableConfig.x,
                y: tableConfig.y + tableConfig.headerHeight,
              }),
              endPoint: new NutrientViewer.Geometry.Point({
                x: tableConfig.x + totalWidth,
                y: tableConfig.y + tableConfig.headerHeight,
              }),
              strokeColor: new NutrientViewer.Color({ r: 0, g: 0, b: 0 }),
              strokeWidth: 2,
              boundingBox: new NutrientViewer.Geometry.Rect({
                left: tableConfig.x,
                top: tableConfig.y + tableConfig.headerHeight - 1,
                width: totalWidth,
                height: 2,
              }),
            }),
          );

          // Header text
          currentX = tableConfig.x;
          tableData.headers.forEach((header, index) => {
            annotations.push(
              new NutrientViewer.Annotations.TextAnnotation({
                pageIndex: tableConfig.pageIndex,
                text: { format: "plain", value: header },
                boundingBox: new NutrientViewer.Geometry.Rect({
                  left: currentX + 5,
                  top: tableConfig.y + 8,
                  width: tableConfig.columnWidths[index] - 10,
                  height: tableConfig.headerHeight - 16,
                }),
                fontSize: 11,
                font: "Helvetica-Bold",
                fontColor: new NutrientViewer.Color({ r: 0, g: 0, b: 0 }),
                horizontalAlign: "center",
              }),
            );
            currentX += tableConfig.columnWidths[index];
          });

          // Draw table rows
          tableData.rows.forEach((row, rowIndex) => {
            const rowY =
              tableConfig.y +
              tableConfig.headerHeight +
              rowIndex * tableConfig.rowHeight;

            // Draw vertical lines for each column
            currentX = tableConfig.x;
            for (let i = 0; i <= tableConfig.columnWidths.length; i++) {
              annotations.push(
                new NutrientViewer.Annotations.LineAnnotation({
                  pageIndex: tableConfig.pageIndex,
                  startPoint: new NutrientViewer.Geometry.Point({
                    x: currentX,
                    y: rowY,
                  }),
                  endPoint: new NutrientViewer.Geometry.Point({
                    x: currentX,
                    y: rowY + tableConfig.rowHeight,
                  }),
                  strokeColor: new NutrientViewer.Color({
                    r: 100,
                    g: 100,
                    b: 100,
                  }),
                  strokeWidth: 1,
                  boundingBox: new NutrientViewer.Geometry.Rect({
                    left: currentX - 0.5,
                    top: rowY,
                    width: 1,
                    height: tableConfig.rowHeight,
                  }),
                }),
              );
              if (i < tableConfig.columnWidths.length) {
                currentX += tableConfig.columnWidths[i];
              }
            }

            // Draw horizontal line for row
            annotations.push(
              new NutrientViewer.Annotations.LineAnnotation({
                pageIndex: tableConfig.pageIndex,
                startPoint: new NutrientViewer.Geometry.Point({
                  x: tableConfig.x,
                  y: rowY + tableConfig.rowHeight,
                }),
                endPoint: new NutrientViewer.Geometry.Point({
                  x: tableConfig.x + totalWidth,
                  y: rowY + tableConfig.rowHeight,
                }),
                strokeColor: new NutrientViewer.Color({
                  r: 100,
                  g: 100,
                  b: 100,
                }),
                strokeWidth: 1,
                boundingBox: new NutrientViewer.Geometry.Rect({
                  left: tableConfig.x,
                  top: rowY + tableConfig.rowHeight - 0.5,
                  width: totalWidth,
                  height: 1,
                }),
              }),
            );

            // Add row data
            const rowData = [row.name, row.department, row.amount, row.date];

            currentX = tableConfig.x;
            rowData.forEach((data, colIndex) => {
              annotations.push(
                new NutrientViewer.Annotations.TextAnnotation({
                  pageIndex: tableConfig.pageIndex,
                  text: { format: "plain", value: data },
                  boundingBox: new NutrientViewer.Geometry.Rect({
                    left: currentX + 5,
                    top: rowY + 7,
                    width: tableConfig.columnWidths[colIndex] - 10,
                    height: tableConfig.rowHeight - 14,
                  }),
                  fontSize: 9,
                  fontColor: new NutrientViewer.Color({ r: 0, g: 0, b: 0 }),
                  horizontalAlign: colIndex === 2 ? "right" : "left",
                }),
              );
              currentX += tableConfig.columnWidths[colIndex];
            });
          });

          try {
            // Create all chart and table annotations
            const created = await instance.create(annotations);
            console.log(
              "Chart and table created successfully with annotations!",
              created.size,
            );
          } catch (error) {
            console.error("Error creating annotations:", error);
          }
        })
        .catch((error) => {
          console.error("Error loading Nutrient Viewer:", error);
        });
    }

    return () => {
      NutrientViewer?.unload(container);
    };
  }, []);

  return <div ref={containerRef} style={{ width: "100%", height: "100vh" }} />;
}
