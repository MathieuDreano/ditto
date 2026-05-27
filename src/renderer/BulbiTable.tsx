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

/** Search the tree depth-first for a node whose path matches the given path. */
const findNode = (nodes: JsonNode[], path: string): JsonNode | undefined => {
  for (const node of nodes) {
    if (node.path === path) return node;
    if (node.children) {
      const found = findNode(node.children, path);
      if (found) return found;
    }
  }
  return undefined;
};

const BulbiTable = ({ data }: { data: JsonObject[] }) => {
  console.count('rendering BulbiTable');
  const sampleObject =  data[0];
  const [tree, setTree] = useState<JsonNode[]>(getTree(data[0]));
  const [headers, setHeaders] = useState<JsonNode[]>([...tree]);
  const [rows, setRows] = useState<JsonObject[]>([...data]);
  const [visiblePaths, setVisiblePaths] = useState<string[]>(flatten(tree).map(n => n.path));

  useEffect(() => {
    console.log('headers useEffect', headers);
  }, [headers]);

  function split(header: JsonNode) {
    console.log('splitting', header);
    if (!Array.isArray(header.children) || header.children.length === 0) {
      console.warn('Header does not have children to split:', header);
      return;
    }
    const keyToSplit: string = header.path;

    // Replace the parent header with its children
    setHeaders(previous => {
      const index = previous.indexOf(header);
      if (index === -1) return previous;
      const next = [...previous];
      next.splice(index, 1, ...(header.children as JsonNode[]));
      return next;
    });

    // Expand each row: replace the nested object with individual flat keys
    setRows(prev =>
      prev.map((row: JsonObject) => {
        if (row[keyToSplit] && typeof row[keyToSplit] === 'object') {
          const newRow = { ...row };
          Object.keys(newRow[keyToSplit]).forEach((innerKey) => {
            newRow[`${keyToSplit}.${innerKey}`] = newRow[keyToSplit][innerKey];
          });
          delete newRow[keyToSplit];
          return newRow;
        }
        return row;
      })
    );
  }

  function regroup(columnKey: string) {
    console.log(`regrouping ${columnKey}`);

    const commonPrefix = columnKey.substring(0, columnKey.lastIndexOf('.'));
    if (!commonPrefix) return;

    // Find all current headers that are children of the common prefix
    const innerKeys = headers.filter((header: JsonNode) =>
      header.path.startsWith(`${commonPrefix}.`),
    );

    if (innerKeys.length < 2) return;

    // Locate the parent node in the original tree structure
    const parentNode = findNode(tree, commonPrefix);
    if (!parentNode) return;

    // Replace the child headers with the parent node at the position of the first child
    setHeaders(previous => {
      const firstChildIndex = previous.indexOf(innerKeys[0]);
      if (firstChildIndex === -1) return previous;
      const next = [...previous];
      next.splice(firstChildIndex, innerKeys.length, parentNode);
      return next;
    });

    // Recombine the flat keys back into a nested object in each row
    setRows((previousRows: JsonObject[]) =>
      previousRows.map((row: JsonObject) => {
        if (innerKeys.some((innerKey) =>
          Object.prototype.hasOwnProperty.call(row, innerKey.path),
        )) {
          const newRow = { ...row };
          const combinedObject: { [key: string]: any } = {};
          innerKeys.forEach((innerKey) => {
            const keyWithoutPrefix = innerKey.path.substring(commonPrefix.length + 1);
            combinedObject[keyWithoutPrefix] = newRow[innerKey.path];
            delete newRow[innerKey.path];
          });
          newRow[commonPrefix] = combinedObject;
          return newRow;
        }
        return row;
      }),
    );
  }

  const toggleVisibility = (node: JsonNode) => {
    console.log('hide or show ', node.name);
    setVisiblePaths((prev) =>
      prev.includes(node.path) ?
        [...prev.filter((n) => n !== node.path)]
        : [ ...prev, node.path ]
    );
  };

  const formatHeader = (header: string) => {
    return header.toUpperCase().replaceAll('_', '.');
  };

  const formatCellValue = (value: unknown) => {
    return value !== null && typeof value === 'object'
      ? JSON.stringify(value, null, 2)
      : String(value);
  };

  const isVisible = (node: JsonNode): boolean => {
    return visiblePaths.some((visiblePath: string) => visiblePath === node.path)
  }

  return (
    <div className="data-container">
      <JsonStructure
        sampleObject={data[0]}
        onToggleVisibility={(node) => toggleVisibility(node)}
        visiblePaths={visiblePaths}
      />
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              {
                headers.filter(isVisible).map(
                  (header) =>(<HeaderCell header={header} onToggleVisibility={toggleVisibility} onSplit={split} onRegroup={regroup} />))
              }
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map(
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
