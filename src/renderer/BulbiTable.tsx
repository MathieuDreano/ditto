import React, { useState } from 'react';
import {
  Button,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import TableCell from '@mui/material/TableCell';
// eslint-disable-next-line import/no-cycle
import JsonStructure from './JsonStructure';

export interface JsonObject {
  [key: string]: any;
}
export interface JsonNode {
  name: string;
  path: string;
  visible: boolean;
}

function BulbiTable({ data }: { data: JsonObject[] }) {
  const mapToHeaderStructure = (keys: string[]): JsonNode[] => {
    return keys.map((key) => ({ path: key, visible: true }));
  };

  const [rows, setRows] = useState(data);
  const [headers, setHeaders] = useState(
    mapToHeaderStructure(Object.keys(data[0])),
  );

  const [visibleColumns, setVisibleColumns] = useState(headers);

  function getHeaderIndex(columnKey: string) {
    return headers.findIndex((header) => header.path === columnKey);
  }

  function splitInnerObject(columnKey: string) {
    console.log(columnKey);
    // Split headers
    console.log('headers before', headers);
    const firstRow: JsonObject = rows[0];
    const objectToSplit = firstRow[columnKey];
    if (objectToSplit && typeof objectToSplit === 'object') {
      const newKeys: string[] = [];
      Object.keys(objectToSplit).forEach((innerKey) => {
        const newKey = `${columnKey}_${innerKey}`;
        newKeys.push(newKey);
      });
      setVisibleColumns([...visibleColumns, ...mapToHeaderStructure(newKeys)]);
      headers.splice(
        getHeaderIndex(columnKey),
        1,
        ...mapToHeaderStructure(newKeys),
      );

      setHeaders(headers);
      console.log('headers after', headers);
      // Split each row
      setRows((previousRows: any[]) =>
        previousRows.map((row: { [x: string]: any }) => {
          if (row[columnKey] && typeof row[columnKey] === 'object') {
            Object.keys(row[columnKey]).forEach((innerKey) => {
              const newKey = `${columnKey}_${innerKey}`;
              console.log('newKey', newKey);
              row[newKey] = row[columnKey][innerKey];
            });
            delete row[columnKey];
          }
          return row;
        }),
      );
    }
  }

  function combineInnerObject(columnKey: string) {
    console.log(columnKey);

    // Find columns to combine
    const commonPrefix = columnKey.substring(0, columnKey.lastIndexOf('_'));
    const innerKeys = headers.filter((header) =>
      header.path.startsWith(`${commonPrefix}_`),
    );

    if (innerKeys.length > 1) {
      // Combine headers
      console.log('headers before', headers);
      const combinedKey = commonPrefix;
      headers.splice(
        getHeaderIndex(commonPrefix),
        innerKeys.length,
        mapToHeaderStructure([combinedKey])[0],
      );
      setHeaders([...headers]);
      console.log('headers after', headers);

      // Combine in each row
      setRows((previousRows: any[]) =>
        previousRows.map((row: { [x: string]: any }) => {
          if (
            innerKeys.some((innerKey) =>
              Object.prototype.hasOwnProperty.call(row, innerKey.path),
            )
          ) {
            const combinedObject: { [x: string]: any } = {};
            innerKeys.forEach((innerKey) => {
              const keyWithoutPrefix = innerKey.path.substring(
                commonPrefix.length + 1,
              );
              combinedObject[keyWithoutPrefix] = row[innerKey.path];
              delete row[innerKey.path];
            });
            row[combinedKey] = combinedObject;
          }
          return row;
        }),
      );

      // Remove empty columns
      setHeaders((prevHeaders) =>
        prevHeaders.filter((key) => !key.path.startsWith(`${commonPrefix}_`)),
      );
    }
  }

  const toggleVisibility = (column: JsonNode) => {
    if (visibleColumns.includes(column)) {
      // hide it
      setVisibleColumns(visibleColumns.filter((col) => col !== column));
    } else {
      // show it
      setVisibleColumns([...visibleColumns, column]);
    }
  };

  const formatHeader = (header: string) => {
    console.log('header', header);
    return header.toUpperCase().replaceAll('_', '.');
  };

  const formatCellValue = (value: null) => {
    return value !== null && typeof value === 'object'
      ? JSON.stringify(
          value,
          (key, value) => {
            return visibleColumns.some((header) => header.path === key)
              ? undefined
              : value;
          },
          2,
        )
      : value;
  };

  return (
    <div className="data-container">
      <JsonStructure
        sampleObject={data[0]}
        onToggleVisibility={toggleVisibility}
        visibleColumns={visibleColumns}
      />
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              {visibleColumns.map((header) => (
                <TableCell key={header.path}>
                  <span style={{ cursor: 'pointer' }}>
                    {formatHeader(header.path)}
                  </span>
                  <br />
                  <div>
                    <Button
                      style={{ border: '1px solid #FFFFFF' }}
                      onClick={() => combineInnerObject(header.path)}
                    >
                      -
                    </Button>
                    <Button
                      style={{ border: '1px solid #FFFFFF' }}
                      onClick={() => splitInnerObject(header.path)}
                    >
                      +
                    </Button>
                  </div>
                  <Button
                    key={header.path}
                    onClick={() => toggleVisibility(header)}
                  >
                    Hide
                  </Button>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map(
              (
                row: { [x: string]: any },
                rowIndex: React.Key | null | undefined,
              ) => (
                <tr key={rowIndex}>
                  {visibleColumns.map((header) => (
                    <TableCell className="truncate-cell" key={header.path}>
                      {formatCellValue(row[header.path])}
                    </TableCell>
                  ))}
                </tr>
              ),
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}

export default BulbiTable;
