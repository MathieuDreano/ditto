import React from 'react';
import Button from '@mui/material/Button';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
} from '@mui/material';
import Paper from '@mui/material/Paper';

export interface JsonNode {
  name: string;
  path: string;
  visible: boolean;
  children?: JsonNode[];
}

function isObjectWithKeys(value: {} | null) {
  return (
    value !== undefined &&
    value !== null &&
    typeof value === 'object' &&
    typeof value !== 'string' &&
    value !== null &&
    !Array.isArray(value) &&
    Object.keys(value).length > 0
  );
}

function getChildrenNode(object: any, parentPath: string): JsonNode[] {
  const childrenKeys = Object.keys(object);
  const childNodes = childrenKeys.map((childKey) => {
    const childPath =
      parentPath === '' ? childKey : `${parentPath}.${childKey}`;
    console.log('childPath', childPath);
    return {
      name: childKey,
      path: childPath,
      visible: false,
      children: isObjectWithKeys(object)
        ? getChildrenNode(object[childKey], childPath)
        : [],
    };
  });
  return childNodes;
}

export function getRootNode(rootObject: any) {
  console.log('rootObject', rootObject);
  const rootNode: JsonNode = {
    name: 'root',
    path: '',
    visible: true,
    children: isObjectWithKeys(rootObject)
      ? getChildrenNode(rootObject, '')
      : [],
  };
  return rootNode;
}

function JsonStructure({
  sampleObject,
  onToggleVisibility,
  visibleColumns,
}: {
  sampleObject: object;
  onToggleVisibility: any;
  visibleColumns: JsonNode[];
}) {
  console.log('rootNode', getRootNode(sampleObject));
  const renderStructure = (
    objectNode: { [x: string]: any },
    parentPath = '',
    objectName = '',
  ) => {
    const parentNode: JsonNode = {
      name: objectName,
      path: parentPath === '' ? objectName : `${parentPath}.${objectName}`,
      visible: visibleColumns.some(
        (visibleColumn) =>
          visibleColumn.path ===
          (parentPath === '' ? objectName : `${parentPath}.${objectName}`),
      ),
    };
    const childrenKeys = Object.keys(objectNode);
    return childrenKeys.map((childKey) => {
      const childNode: JsonNode = {
        name: childKey,
        path:
          parentNode.path === '' ? childKey : `${parentNode.path}.${childKey}`,
        visible: visibleColumns.some(
          (visibleColumn) =>
            visibleColumn.path ===
            (parentNode.path === ''
              ? childKey
              : `${parentNode.path}.${childKey}`),
        ),
      };
      // console.log(childNode);
      return (
        <TableRow key={`${childNode.path}`}>
          <TableCell>
            <Button
              onClick={() => onToggleVisibility(childNode)}
              variant="outlined"
              color={childNode.visible ? 'primary' : 'secondary'}
            >
              <span
                style={
                  childNode.visible
                    ? undefined
                    : { textDecoration: 'line-through' }
                }
              >
                {childNode.name}
              </span>
            </Button>
          </TableCell>
          {isObjectWithKeys(objectNode[childKey]) ? (
            <TableCell>
              <Table aria-label="json-structure">
                <TableBody>
                  {renderStructure(
                    objectNode[childKey],
                    parentNode.path,
                    childKey,
                  )}
                </TableBody>
              </Table>
            </TableCell>
          ) : undefined}
        </TableRow>
      );
    });
  };

  return (
    <Accordion>
      <AccordionSummary expandIcon={<span>expand</span>}>
        <Typography>JSON Structure</Typography>
      </AccordionSummary>
      <AccordionDetails>
        <TableContainer className="json-structure" component={Paper}>
          <Table aria-label="json-structure">
            <TableBody>{renderStructure(sampleObject)}</TableBody>
          </Table>
        </TableContainer>
      </AccordionDetails>
    </Accordion>
  );
}

export default JsonStructure;
