import React, { useState, useEffect } from 'react';
import {
  Box,
  Select,
  MenuItem,
  Typography,
} from '@mui/material';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';

const PaginationTable = ({ data, itemsPerPage, page, setItemsPerPage, setPage, itemsPerPageOptions }) => {
  const totalItems = data?.totalElements;
  
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const newTotalPages = Math.ceil(totalItems / itemsPerPage);
    setTotalPages(newTotalPages);
  
  }, [totalItems, itemsPerPage]);

  const handleChangeItemsPerPage = (event) => {
    const newItemsPerPage = parseInt(event.target.value);
    setItemsPerPage(newItemsPerPage);
    setPage(0); // Reset page when changing items per page
  };

  const handleNextPage = () => {
    if (page < totalPages - 1) {
      setPage(page + 1);
    }
  };

  const handlePreviousPage = () => {
    if (page > 0) {
      setPage(page - 1);
    }
  };

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '0px',
        }}
      >
        <Box
          sx={{
            padding: '5px',
            display: 'flex',
            alignItems: 'center',
            columnGap: '20px',
          }}
        >
          <Select
            value={itemsPerPage}
            onChange={handleChangeItemsPerPage}
            sx={{ width: 'auto', height: '40px' }}
          >
            {itemsPerPageOptions.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
          <Typography>Lignes par page</Typography>
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            padding: '10px',
            columnGap: '10px',
          }}
        >
          <Typography>
            {page * itemsPerPage + 1} - {Math.min((page + 1) * itemsPerPage, totalItems)} sur {totalItems}
          </Typography>
          <Box
            sx={{
              display: 'flex',
              columnGap: '20px',
            }}
          >
            <ChevronLeftIcon sx={{
              cursor:'pointer'
            }} onClick={handlePreviousPage} />
            <ChevronRightIcon sx={{
              cursor:'pointer'
            }}  onClick={handleNextPage} />
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default PaginationTable;
