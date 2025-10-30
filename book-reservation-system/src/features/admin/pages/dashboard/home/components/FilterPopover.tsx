import React from "react";
import {
  Popover,
  Box,
  Typography,
  Divider,
  FormGroup,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import { BookCategory } from "../../../../types/adminTypes";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";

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

  const handleAuthorChange = () => {
    setFilters((prev) => ({
      authors: !prev.authors,
      category: !prev.authors ? null : prev.category,
    }));
  };

  const handleCategoryChange = (value: BookCategory) => {
    setFilters((prev) => ({
      ...prev,
      category: prev.category === value ? null : value,
    }));
  };

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
    >
      <Box className="filterPopoverBox">
        <Typography variant="subtitle1" fontWeight="bold">
          Authors
        </Typography>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox
                className="filterCheckbox"
                checked={filters.authors}
                onChange={handleAuthorChange}
              />
            }
            label="Authors"
          />
        </FormGroup>

        <Divider className="filterDivider" />
        <Typography variant="subtitle1" fontWeight="bold">
          Category
        </Typography>
        <FormGroup className="filterCategoryGroup">
          {Object.entries(BookCategory)
            .filter(([_, value]) => typeof value === "number")
            .map(([key, value]) => (
              <FormControlLabel
                key={key}
                control={
                  <Checkbox
                    icon={<RadioButtonUncheckedIcon className="filterRadioIcon" />}
                    checkedIcon={<RadioButtonCheckedIcon className="filterRadioIcon" />}
                    checked={filters.category === value}
                    disabled={filters.authors}
                    onChange={() => handleCategoryChange(value as BookCategory)}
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