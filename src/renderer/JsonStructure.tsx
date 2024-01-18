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
// eslint-disable-next-line import/no-cycle
import { JsonNode } from './BulbiTable';

function isObjectWithKeys(value: {} | null) {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    Object.keys(value).length > 0
  );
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
  console.log(visibleColumns);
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
      console.log(childNode);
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
