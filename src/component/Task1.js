import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import SaveIcon from "@mui/icons-material/Save";
import AcUnitIcon from '@mui/icons-material/AcUnit';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import { FormControl, InputLabel, Select, MenuItem, FormHelperText, FormLabel, RadioGroup, FormControlLabel, Radio } from "@mui/material";
import Checkbox from '@mui/material/Checkbox';
import Slider from '@mui/material/Slider';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import { styled } from "@mui/material/styles";

const MyButton = styled(Button)({
  backgroundColor: "green",
  color: "white",
  borderRadius: 20,
});

export default function Task1() {

  const[color,setColor]=React.useState("primary")
   const[disable,setdisable]=React.useState(false)
   const[value,setvalue]=React.useState([])
    const[gender,setgender]=React.useState("male")
   

  //  function getvalue(e){
  //   let mylist=value
  //   mylist.push(e.target.value)
  //   console.log(mylist)
  //  }

   function getvalue(e) {
  setvalue([...value, e.target.value]);
  console.log(value)
}

  function cutome(){
    setColor("secondary")
    setdisable(true)
  }

  function getvalue(e,val){
     console.log(val)    

  }
  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            News
          </Typography>
          <Button color="inherit">Login</Button>
        </Toolbar>
      </AppBar>
    </Box>

          <Button 
        variant="contained" 
        color="primary" 
        startIcon={<SaveIcon />}
      >
        Save
      </Button>

      <br></br>

   <Button variant='contained' color="primary" endIcon={<AcUnitIcon/>}>Hello aptech</Button>
   <Button startIcon={<AccountBalanceIcon/>}>Homepage</Button>

   <Button  disabled={disable} variant='contained' color={color} onClick={()=>{cutome()}}>Click me </Button>

      <span>python</span><Checkbox value="python" onChange={(e)=>{getvalue(e)}}></Checkbox>
<span>java</span><Checkbox value="java"  onChange={(e)=>{getvalue(e)}}>java</Checkbox>
<span>mysql</span><Checkbox value="mysql"  onChange={(e)=>{getvalue(e)}}>mysql</Checkbox>

<Box sx={{width:"400px"}}>
<Slider defaultValue={80} valueLabelDisplay="auto" max={200} step={50} onChange={getvalue}></Slider>
</Box>

<TextField defaultValue={1234} variant="filled" type="number"></TextField>
<TextField defaultValue="name Fill" variant="filled" type="text"></TextField>

<Stack spacing={4} direction={{xs:"column",sm:"row",md:"column",lg:"row"}} justifyContent="right" alignItems="center">
<Button variant='contained'>One </Button>
<Button variant='contained'>Two</Button>
<Button variant='contained'>Three</Button>
</Stack>

<Box display="flex" justifyContent="center" gap={4}>
<FormControl>
<FormLabel>Select Gender</FormLabel>
<FormLabel>{gender}</FormLabel>
<RadioGroup name="gender" defaultValue="male" row onChange={(e)=>setgender(e.target.value)}>
  <FormControlLabel value="male" control={<Radio/>} label="Male"/>
  <FormControlLabel value="female" control={<Radio/>} label="Female"/> 
 </RadioGroup>
</FormControl>
<FormControl>
  <TextField id="standard-basic" label="Standard" variant="standard" />
    <TextField id="filled-basic" label="Filled" variant="filled" />
</FormControl>
 
</Box>

<Button
  sx={{
    backgroundColor: "blue",
    color: "white",
    borderRadius: 3,
  }}
>
  Click Me12
</Button>

<MyButton>My Button</MyButton>

  <Button
      sx={{
        backgroundColor: "primary.main",
        color: "white",
        "&:hover": {
          backgroundColor: "secondary.main",
        },
        borderRadius: 2,
      }}
    >
      Custom Button
    </Button>

<Box
  sx={{
    border: '1px solid #ccc',
    borderRadius: 2,
    p: 2,
    boxShadow: 2,
  }}
>
  Card Content
</Box>

<Box
  sx={{
    width: {
      xs: '100%',
      sm: '50%',
      md: '25%',
    },
    bgcolor: 'lightgreen',
    p: 2,
  }}
>
  Responsive Box
</Box>

<Box sx={{ display: 'flex', gap: 2 }}>
  <Button>Button 1</Button>
  <Button>Button 2</Button>
</Box>
       
    </>
  
  );
}
