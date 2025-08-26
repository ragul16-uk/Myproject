import * as React from 'react';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

export default function Material() {
  return (
    <Stack spacing={2} direction="row">
     
      <Button variant="contained" style={{backgroundColor:"orange"}} size='small'>Contained</Button>
      
    </Stack>
  );
}
