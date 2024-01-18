import React, { useEffect, useState } from 'react';
import {
  Button,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material';
import { styled } from '@mui/material/styles';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import { TableVirtuoso, TableComponents } from 'react-virtuoso';
import JsonStructure from './JsonStructure';
import { JsonObject } from './BulbiTable';

const VirtuosoTable = (props: {visibleColumns: string[], rows: JsonObject[], splitInnerObject: any, combineInnerObject: any, toggleColumnVisibility: any, formatCellValue: any}) => {

  const mapToColumns = (visibleColumns: any[]): ColumnData[] => {
    return visibleColumns.map(visibleColumn => ({
        width: 120,
        label: visibleColumn,
        dataKey: visibleColumn,
        numeric: false,

    }));
  }

  const columns: ColumnData[] = mapToColumns(props.visibleColumns);

  const virtuosoTableComponents: TableComponents<any> = {
    Scroller: React.forwardRef<HTMLDivElement>((props, ref) => (
      <TableContainer component={Paper} {...props} ref={ref} />
    )),
    Table: (props) => (
      <Table {...props} sx={{ borderCollapse: 'separate', tableLayout: 'fixed' }} />
    ),
    TableHead,
    TableRow: ({ item: _item, ...props }) => <TableRow {...props} />,
    TableBody: React.forwardRef<HTMLTableSectionElement>((props, ref) => (
      <TableBody {...props} ref={ref} />
    )),
  };
  interface ColumnData {
    dataKey: any;
    label: string;
    numeric?: boolean;
    width: number;
  }
  const formatHeader = (header: ColumnData) => {
    return header.label?.toUpperCase().replaceAll('_', '.');
  };
  function fixedHeaderContent() {
    return (
      <TableRow>
        {columns.map((header:ColumnData, index:any) => (
          <TableCell key={header.dataKey}
                     variant="head"
                     align={header.numeric || false ? 'right' : 'left'}
                     style={{ width: header.width }}
                     sx={{
                       backgroundColor: 'background.paper',
                     }}>
            <div>
                  <span style={{ cursor: 'pointer' }}>
                    {formatHeader(header)}
                  </span>
              <br />
              <div>
                <Button onClick={() => props.combineInnerObject(header)}>-</Button>
                <Button onClick={() => props.splitInnerObject(header)}>+</Button>
              </div>
              <Button onClick={() => props.toggleColumnVisibility(header)}>hide</Button>
            </div>
          </TableCell>
        ))}
      </TableRow>
    );
  }

  function rowContent(_index: number, row: JsonObject) {
    return (
      <React.Fragment>
        <tr key={_index}>
            {props.visibleColumns.map((header: string) => (
              <TableCell className="truncate-cell" key={header}>
                {props.formatCellValue(row[header])}
              </TableCell>
            ))}
          </tr>
      </React.Fragment>
    );
  }
  return (
    <Paper style={{ height: 800, width: '100%' }}>
      <TableVirtuoso
        data={props.rows}
        components={virtuosoTableComponents}
        fixedHeaderContent={() => fixedHeaderContent()}
        itemContent={rowContent}
      />
    </Paper>
  )
}
export default VirtuosoTable;
