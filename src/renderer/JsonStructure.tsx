import React, { useState } from 'react';
import Button from '@mui/material/Button';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import { Accordion, AccordionDetails, AccordionSummary, Typography } from '@mui/material';
import Paper from '@mui/material/Paper';
import { JsonObject } from './BulbiTable';

export interface JsonNode {
  name: string;
  path: string;
  depth: number;
  children?: JsonNode[];
}

function isObjectWithKeys(value: unknown): boolean {
  return typeof value === 'object' && value !== null && Object.keys(value).length > 0;
}

export const getTree = (objectNode: JsonObject, depth = 0, parentPath?: string): JsonNode[] => {
  return Object.keys(objectNode).map((key) => {
    const path = [parentPath, key].filter(Boolean).join('.');
    const isArray = Array.isArray(objectNode[key]);
    const keyObject = objectNode[key];
    return {
      name: key,
      path: path,
      depth: depth,
      isArray: isArray,
      children: isObjectWithKeys(isArray && (keyObject.length > 0) ? keyObject[0] : keyObject) ? getTree(isArray ? keyObject[0] : keyObject, depth+1, path) : undefined
    }
  });
};

const JsonStructure = ({
  sampleObject,
  onToggleVisibility,
  visiblePaths,
  onKeepNode,
  keptPaths,
}: {
  sampleObject: object;
  onToggleVisibility: (node: JsonNode) => void;
  visiblePaths: String[];
  onKeepNode: (node: JsonNode) => void;
  keptPaths: String[];
}) => {

  const [tree, _setTree] = useState(getTree(sampleObject))

  const isVisible = (node: JsonNode): boolean => {
    return visiblePaths.some((visiblePath: String) => visiblePath === node.path)
  }

  const isKept = (node: JsonNode): boolean => {
    return keptPaths.some((keptPath: String) => keptPath === node.path)
  }

  const getNodeRow = (node: JsonNode) => {
    const visible = isVisible(node);
    const kept = isKept(node);
    return (
      <TableRow key={`${node.path}`}>
        <TableCell>
          <Button
            onClick={() => onToggleVisibility(node)}
            variant="outlined"
            color={ visible ? 'primary' : 'secondary'}
          >
              <span style={ visible ? undefined : { textDecoration: 'line-through' } }>
                {node.name}
              </span>
          </Button>
          <Button
            onClick={() => onKeepNode(node)}
            variant="outlined"
            color={ kept ? 'success' : 'secondary'}
          >
            Keep
          </Button>
        </TableCell>
        <TableCell>
          <Table aria-label="json-structure">
            <TableBody>
              {node.children?.map(getNodeRow)}
            </TableBody>
          </Table>
        </TableCell>
      </TableRow>
    );
  }

  return (
    <Accordion>
      <AccordionSummary expandIcon={<span>expand</span>}>
        <Typography>JSON Structure</Typography>
      </AccordionSummary>
      <AccordionDetails>
        <TableContainer className="json-structure" component={Paper}>
          <Table aria-label="json-structure">
            <TableBody>{tree.map(getNodeRow)}</TableBody>
          </Table>
        </TableContainer>
      </AccordionDetails>
    </Accordion>
  );
}

export default JsonStructure;
