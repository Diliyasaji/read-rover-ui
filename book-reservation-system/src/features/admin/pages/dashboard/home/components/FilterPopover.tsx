import React from "react";
import { Popover, Box, Typography, Divider, FormGroup, FormControlLabel, Checkbox } from "@mui/material";
import { BookCategory } from "../../../../types/adminTypes";
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked';
interface FilterPopoverProps {
  anchorEl: HTMLElement | null;
  onClose: () => void;
  filters: {
    authors: boolean;
    category: BookCategory | null;
  };
  setFilters: React.Dispatch<
    React.SetStateAction<{
      authors: boolean;
      category: BookCategory | null;
    }>
  >;
}

const FilterPopover: React.FC<FilterPopoverProps> = ({
  anchorEl,
  onClose,
  filters,
  setFilters,
}) => {
  const open = Boolean(anchorEl);

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
    >
      <Box sx={{ p: 2, width: 220, bgcolor: '#a5a4a4ff' }}>
        <Typography variant="subtitle1" fontWeight="bold">
          Authors
        </Typography>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox
                checked={filters.authors}
                onChange={() =>
                  setFilters((prev) => ({ ...prev, authors: !prev.authors }))
                }
              />
            }
            label="Authors"
          />
        </FormGroup>

        <Divider sx={{ my: 1 }} />
        <Typography variant="subtitle1" fontWeight="bold">
          Category
        </Typography>
        <FormGroup>
          {Object.entries(BookCategory)
            .filter(([key, value]) => typeof value === "number")
            .map(([key, value]) => (
              <FormControlLabel
                key={key}
                control={
                  <Checkbox
                    icon={<RadioButtonUncheckedIcon />}
                    checkedIcon={<RadioButtonCheckedIcon />}
                    checked={filters.category === value}
                    onChange={() =>
                      setFilters((prev) => ({
                        ...prev,
                        category:
                          prev.category === value
                            ? null
                            : (value as BookCategory),
                      }))
                    }
                  />
                }
                label={key}
              />
            ))}
        </FormGroup>
      </Box>
    </Popover>
  );
};

export default FilterPopover;
