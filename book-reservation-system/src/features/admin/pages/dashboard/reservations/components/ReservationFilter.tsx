import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import { useState } from 'react';
import React from 'react';
export default function ReservationFilter() {
    const [sortOrder, setSortOrder] = React.useState('');

    const handleSortChange = (event: any) => {
        setSortOrder(event.target.value);
    };
    const [date, setDate] = useState("");
    const [value, setValue] = useState< null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setDate(e.target.value);
    };

    return (
        <Box className="filter-box">
            <Box className="filter-form">
                <TextField
                    label="Search by Requested By,Book,ISBN"
                    placeholder="Type to search"
                    variant="outlined"
                    size="small"
                    className='search-button'

                />
                <TextField
                    label="Date From"
                    type="date"
                    variant="outlined"
                    size="small"
                    InputLabelProps={{ shrink: true }}

                />
                <TextField
                    label="Date To"
                    type="date"
                    variant="outlined"
                    size="small"
                    InputLabelProps={{ shrink: true }}

                />
                <Box className="reservation-filter-wrapper">
                    <FormControl size="small" sx={{ minWidth: 180 }}  >
                        <InputLabel id="sort-label">Sort by Date</InputLabel>
                        <Select
                            labelId="sort-label"
                            value={sortOrder}
                            label="Sort by Date"
                            onChange={handleSortChange}
                            MenuProps={{
                                PaperProps: {
                                    sx: {
                                        backgroundColor: '#ffffff',
                                    },
                                },
                            }}
                        >

                            <MenuItem value="newest">Newest to Oldest</MenuItem>
                            <MenuItem value="oldest">Oldest to Newest</MenuItem>

                        </Select>
                    </FormControl>
                </Box>
            </Box>
        </Box>
    );
}
