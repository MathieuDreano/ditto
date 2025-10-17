import React, { useEffect, useState, useCallback, useMemo } from 'react';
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
import JsonStructure, { getTree, JsonNode } from './JsonStructure';
import HeaderCell from './HeaderCell';
import { filterData } from './filter';

export interface JsonObject {
  [key: string]: any;
}

const flatten = (nodesToFlatten: JsonNode[]): JsonNode[] => {
  const nodes: JsonNode[] = []; // Array to hold the flattened nodes
  nodesToFlatten.forEach(node => {
    nodes.push(node, ...flatten(node.children ?? [])); // Recursively flatten the children
  });
  return nodes;
};

const BulbiTable = ({ data }: { data: JsonObject[] }) => {
  console.count('rendering BulbiTable');
  const sampleObject =  data[0];
  const [tree, setTree] = useState<JsonNode[]>(getTree(data[0]));
  const [headers, setHeaders] = useState<JsonNode[]>([...tree]);
  const [rows, setRows] = useState<JsonObject[]>([...data]);
  const [visiblePaths, setVisibleNodes] = useState<String[]>(flatten(tree).map(n => n.path));
  const [keptPaths, setKeptPaths] = useState<String[]>([]);

  const onKeepNode = (node: JsonNode) => {
    console.log('keeping ', node.name);
    setKeptPaths((prev) =>
      prev.includes(node.path) ?
        [...prev.filter((n) => n !== node.path)]
        : [ ...prev, node.path ]
    );
  };

  function getHeaderIndex(path: string) {
    return headers.findIndex((header: JsonNode) => header.path === path);
  }

  function split(header: JsonNode) {
    console.log('splitting', header);
    const keyToSplit: string = header.path;
    if (!Array.isArray(header.children) || header.children.length === 0) {
      console.warn('Header does not have children to split:', header);
    }

    setHeaders(previous => {
      previous.splice(previous.indexOf(header), 1, ...header.children as JsonNode[]);
      return [...previous];
    });
    // Split each row
    setRows((prev: JsonObject[]) =>
      [...prev.map((row: JsonObject) => {
        if (row[keyToSplit] && typeof row[keyToSplit] === 'object') {
          Object.keys(row[keyToSplit]).forEach((innerKey) => {
            const newKey = `${keyToSplit}.${innerKey}`;
            row[newKey] = row[keyToSplit][innerKey];
          });
          delete row[keyToSplit];
        }
        return row;
      })]
    );
  }

  useEffect(() => {
    console.log('headers useEffect', headers);
  }, [headers]);

  function regroup(columnKey: string) {
    console.log(`regrouping ${columnKey}`);

    // Find columns to combine
    const commonPrefix = columnKey.substring(0, columnKey.lastIndexOf('.'));
    const innerKeys = headers.filter((header: JsonNode) =>
      header.path.startsWith(`${commonPrefix}.`),
    );

    if (innerKeys.length > 1) {
      // Combine headers
      const combinedKey = commonPrefix;
      headers.splice(
        getHeaderIndex(commonPrefix),
        innerKeys.length,
        ...[]//TODO mapToHeaderStructure([combinedKey])[0],
      );
      setHeaders([...headers]);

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
      setHeaders((prevHeaders: JsonNode[]) =>
        prevHeaders.filter((key) => !key.path.startsWith(`${commonPrefix}.`)),
      );
    }
  }

  const toggleVisibility = (node: JsonNode) => {
    console.log('hide or show ', node.name);
    setVisibleNodes((prev) =>
      prev.includes(node.path) ?
        [...prev.filter((n) => n !== node.path)]
        : [ ...prev, node.path ]
    );
  };

  const formatHeader = (header: string) => {
    return header.toUpperCase().replaceAll('_', '.');
  };

  const formatCellValue = (value: null) => {
    return value !== null && typeof value === 'object'
      ? JSON.stringify(
          value,
          (key, value) => {
            // Filter out properties based on visiblePaths
            return visiblePaths.includes(key) ? undefined : value;
          },
          2,
        )
      : value + '';
  };

  const isVisible = (node: JsonNode): boolean => {
    return visiblePaths.some((visiblePath: String) => visiblePath === node.path)
  }

  return (
    <div className="data-container">
      <JsonStructure
        sampleObject={data[0]}
        onToggleVisibility={(node) => toggleVisibility(node)}
        visiblePaths={visiblePaths}
        onKeepNode={onKeepNode}
        keptPaths={keptPaths}
      />
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              {
                headers.filter(isVisible).map(
                  (header) =>(<HeaderCell key={header.path} header={header} onToggleVisibility={toggleVisibility} onSplit={split} onRegroup={regroup} />))
              }
            </TableRow>
          </TableHead>
          <TableBody>
            {filterData(rows, keptPaths).map(
              (row: { [x: string]: any }, rowIndex: React.Key | null | undefined,) => (
                <tr key={rowIndex}>
                  {headers.filter(isVisible).map((header) => (
                    <TableCell className="truncate-cell" key={header.path}>{formatCellValue(row[header.path])}</TableCell>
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
