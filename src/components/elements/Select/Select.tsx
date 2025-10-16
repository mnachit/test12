import { FormControl, InputLabel, MenuItem, Select } from '@mui/material'
import React from 'react'

const SelectMui = ({ handleChange, value, name, items, label, isValue, isDisabled }) => {
  return (
    <FormControl fullWidth>
      {!value && <InputLabel id="selectMui" shrink={false}>{label}</InputLabel>}
      <Select
        labelId="selectComponent"
        id="selectMui"
        name={name}
        value={value}
        onChange={handleChange}
        variant="outlined"
        disabled={isDisabled}
        sx={{
          '.MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(0, 0, 0, 0.23) !important',
          },
          '& .MuiOutlinedInput-input.MuiSelect-select': {
            whiteSpace: 'normal'
          },
        }}
      >
        <MenuItem value={''}>---</MenuItem>
        {(items !== undefined && items.length > 0) ? items?.map((item, index) => (
          <MenuItem key={index} value={isValue ? item.value : item.label}>{item.label}</MenuItem>
        )) : null}
      </Select>
    </FormControl>
  )
}

export default SelectMui
