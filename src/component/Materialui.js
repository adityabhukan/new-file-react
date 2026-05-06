import { Component, useState } from "react";
import {Button , TextField , Checkbox , Slider, Box,Container} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import DeleteIcon from "@mui/icons-material/Delete";
import SendIcon from "@mui/icons-material/Send";
import Grid from '@mui/material/Grid';


function Materialui(){
    const [color,setColor]=useState("primary")
    const [disableBtn, setdisableBtn]=useState(false)
    const [name,setName]=useState([])
    function getValue(e)
    {
        name.push(e.target.value)
        console.log(name)
    }
    function customMe()
{
alert("function called")
setColor("Secondary")
setdisableBtn(true)
}
const mark =[
  {
    value:0,
    label:"start"
  },
  {
    value:100,
    label:"middle"
  },
  {
    value:200,
    label:"stop"
  },
]
  return (
    <div>
    <TextField label="Your Name" variant="outlined"/>
    <Button variant="contained" color="primary" onClick={()=>{alert("Button Clicked")}}>Hello MUI</Button>

    <Button variant="text">Text</Button>
    <Button variant="contained">Contained</Button>
    <Button variant="outlined">Outlined</Button>

    <Button> primary</Button>
    <Button variant="contained" disabled> disabled</Button>
    <Button href="#text-buttons">Link</Button>

    <Button color={color} disabled={disableBtn} variant="outlined" onClick={()=>{customMe()}}>Click me</Button> 

    <Button variant="contained" color="secondary" endIcon={<SaveIcon/>}>Save</Button>
    <Button variant="contained" color="primary" startIcon={<DeleteIcon/>}>Delete</Button>
    <Button variant="contained" color="primary" startIcon={<SendIcon/>}>Send</Button>

    <Checkbox color="primary" value="anil" onChange={(e)=>{getValue(e)}}/>
    <Checkbox color="secondary" value="aditya" onChange={(e)=>{getValue(e)}}/>
    
    <div className="Materialui">
        <h1>React material ui | Slider</h1>
        <div style={{width:300,margin:40}}>
        <Slider color="primary" defaultValue={100} step={10} max={200} marks={mark}/>
        </div>
    </div>

    <Box
      sx={{
        width:200,
        height : 100,
        backgroundColor:"primary.main",
        color:"white",
        display:"flex",
      }} component="span"> Hello MUI

    </Box>
    <Container maxWidth='sm' style={{backgroundColor:'yellow'}}>
      <h1>hello</h1>
    </Container>

   <Box sx={{  p: 2, textAlign: 'center'}}>
  <Grid container spacing={4}>
    <Grid item lg={3} sm={6} xs={12}>
      <h1 style={{ backgroundColor: 'green' }}>Block 1</h1>
    </Grid>
    <Grid item lg={3} sm={6} xs={12}>
      <h1 style={{ backgroundColor: 'green' }}>Block 2</h1>
    </Grid>
    <Grid item lg={3} sm={6} xs={12}>
      <h1 style={{ backgroundColor: 'green' }}>Block 3</h1>
    </Grid>
    <Grid item lg={3} sm={6} xs={12}>
      <h1 style={{ backgroundColor: 'green' }}>Block 4</h1>
    </Grid>
  </Grid>
</Box>


    </div>
  );
}

export default Materialui;