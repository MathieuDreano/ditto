import React from 'react';
import {
  Button,
} from '@mui/material';
import { JsonNode } from './JsonStructure';
import TableCell from '@mui/material/TableCell';

const HeaderCell = ({ header, onSplit, onRegroup, onToggleVisibility }: { header: JsonNode, onSplit: function, onRegroup: function, onToggleVisibility: function }) => {
  function getHeaderIndex(path: string) {
    return headers.findIndex((header: JsonNode) => header.path === path);
  }

  const formatHeader = (header: string) => {
    return header.toUpperCase().replaceAll('_', '.');
  };

  return (
    <TableCell key={header.path}>
      <span style={{ cursor: 'pointer' }}>{formatHeader(header.path)}</span>
      <br />
      <div>
        {(header.depth > 0) ? <Button style={{ border: '1px solid #FFFFFF' }} onClick={() => onRegroup(header.path)}>regroup</Button> : undefined}
        {(header.children) ? <Button style={{ border: '1px solid #FFFFFF' }} onClick={() => onSplit(header)}>split</Button> : undefined}
      </div>
      <Button key={header.path} onClick={() => onToggleVisibility(header)}>Hide</Button>
    </TableCell>
  );
}

export default HeaderCell;
