import React, { useEffect, useState } from 'react';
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

export interface JsonObject {
  [key: string]: any;
}

const getAllPaths = (tree: JsonNode[]) => {
  const paths: string[] = [];
  tree.forEach(node => {
      paths.push(node.path, ...getAllPaths(node.children ?? []))
    }
  );
  return paths;
}

const flatten = (nodesToFlatten: JsonNode[]): JsonNode[] => {
  const nodes: JsonNode[] = []; // Array to hold the flattened nodes
  nodesToFlatten.forEach(node => {
    nodes.push(node, ...flatten(node.children ?? [])); // Recursively flatten the children
  });
  return nodes;
};

const BulbiTable = ({ data }: { data: JsonObject[] }) => {
  const sampleObject =  data[0];
  const [tree, setTree] = useState<JsonNode[]>(getTree(data[0]));
  const [headers, setHeaders] = useState<JsonNode[]>([...tree]);
  const [rows, setRows] = useState<JsonObject[]>([...data]);
  const [visiblePaths, setVisibleNodes] = useState<String[]>(flatten(tree).map(n => n.path));
  console.log('visiblePaths', visiblePaths);
  function getHeaderIndex(path: string) {
    return headers.findIndex((header: JsonNode) => header.path === path);
  }

  function split(header: JsonNode) {
    // Split headers
    const columnKey: string = header.path;
    const firstRow: JsonObject = rows[0];
    console.log('firstRow', firstRow);
    const objectToSplit = firstRow[columnKey];
    console.log('splitting', objectToSplit);
    console.log('headerToSplit', header);
    if (objectToSplit && typeof objectToSplit === 'object') {
      headers.splice(headers.indexOf(header), 1, ...header.children??[header])
      setHeaders(previous => {
        return [
          ...headers
        ]
      });
      // Split each row
      setRows((previousRows: JsonObject[]) =>
        [...previousRows.map((row: JsonObject) => {
          if (row[columnKey] && typeof row[columnKey] === 'object') {
            Object.keys(row[columnKey]).forEach((innerKey) => {
              const newKey = `${columnKey}.${innerKey}`;
              row[newKey] = row[columnKey][innerKey];
            });
            delete row[columnKey];
          }
          return row;
        })]
      );
    }
  }

  useEffect(() => {
    console.log('headers', headers);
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
    setVisibleNodes((prevVisibleNodes) =>
      prevVisibleNodes.includes(node.path) ?
        prevVisibleNodes.filter((n) => n !== node.path)
        : [ ...prevVisibleNodes, node.path ]
    );
  };

  const formatHeader = (header: string) => {
    return header.toUpperCase().replaceAll('_', '.');
  };

  const formatCellValue = (value: null) => {
    console.log('value:', value);
    return value !== null && typeof value === 'object'
      ? JSON.stringify(
          value,
          (key, value) => {
            // Filter out properties based on visiblePaths
            console.log('visiblePaths.includes(key):', visiblePaths.includes(key));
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
      />
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              {headers.filter(isVisible).map((header) => (
                <TableCell key={header.path}>
                  <span style={{ cursor: 'pointer' }}>
                    {formatHeader(header.path)}
                  </span>
                  <br />
                  <div>
                    {
                      /*TODO extract in header cell*/
                      header.depth > 0 && <Button
                        style={{ border: '1px solid #FFFFFF' }}
                        onClick={() => regroup(header.path)}
                      >
                      -
                    </Button>
                    }
                    {header.children && <Button
                      style={{ border: '1px solid #FFFFFF' }}
                      onClick={() => split(header)}
                    >
                      +
                    </Button>}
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
                  {headers.filter(isVisible).map((header) => (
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
