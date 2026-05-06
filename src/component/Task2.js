import {useState} from 'react';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import AlarmIcon from '@mui/icons-material/Alarm';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import ButtonGroup from '@mui/material/ButtonGroup';
import Checkbox from '@mui/material/Checkbox';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Slider from '@mui/material/Slider';
import TextField from '@mui/material/TextField';
import Switch from '@mui/material/Switch';
import { Box } from '@mui/material';
import Container from "@mui/material/Container";
import Grid from '@mui/material/Grid';


export default function Task2() {
  const [color,setColor]=useState("primary")
  const [disableBtn,setDisableBtn]=useState(false)
  const[name,setname]=useState([])
  const [gender,setgender]=useState("male")
   const [value, setValue] = useState("male");
   console.log(value)

  const testfun=(e)=>{
    alert(e.target.value)
    setgender(e.target.value)
  }

  function customMe(){
    setColor("secondary")
    setDisableBtn(true)
    // alert("function call")
  }

  function getValue(e){
    let data=name
    name.push(e.target.value)
    console.log(name)
  }

  const marks=[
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
     {
      value:45,
        label:"custom 45"
    }
  ]

  const getvalue=(e,val)=>{
    console.log(val)
  }

  const getdata=(e)=>{
    console.log(e.target.value)
  }

  const getswitchval=(e,val)=>{
    console.log(val)
  }
  return (
    <>    
      <Button variant="contained">Hello world</Button> 
      <Button variant="text">Text</Button>
<Button variant="contained">Contained</Button>
<Button variant="outlined">Outlined</Button>
<Button variant="contained">Contained</Button>
<Button variant="contained" disabled>
  Disabled
</Button>
<Button variant="contained" href="#contained-buttons">
  Link
</Button>  
<Button variant="outlined">Primary</Button>
<Button variant="outlined" disabled>
  Disabled
</Button>
<Button variant="outlined" href="#outlined-buttons">
  Link
</Button>
<Button
  onClick={() => {
    alert('clicked');
  }}
>
  Click me
</Button>
<Button color="secondary">Secondary</Button>
<Button variant="contained" color="success">
  Success
</Button>
<Button variant="outlined" color="error">
  Error
</Button>
<Button variant="outlined" startIcon={<DeleteIcon />}>
  Delete
</Button>
<Button variant="contained" endIcon={<SendIcon />}>
  Send
</Button><br></br>
<Stack direction="row" spacing={1}>
      <IconButton aria-label="delete">
        <DeleteIcon />
      </IconButton>
      <IconButton aria-label="delete" disabled color="primary">
        <DeleteIcon />
      </IconButton>
      <IconButton color="secondary" aria-label="add an alarm">
        <AlarmIcon />
      </IconButton>
      <IconButton color="primary" aria-label="add to shopping cart">
        <AddShoppingCartIcon />
      </IconButton>
    </Stack>

    <Button color={color} disabled={disableBtn} variant='contained' onClick={()=>{customMe()}} endIcon={<DeleteIcon/>}>Click me</Button>

    <ButtonGroup orientation="vertical"variant="outlined" aria-label="Basic button group" color="secondary">
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>

      <Checkbox color="primary" value="sapna" onChange={(e)=>{getValue(e)}}/>
      <Checkbox color="primary" value="admin" onChange={(e)=>{getValue(e)}}/>
      <Checkbox color="primary" value="anil" onChange={(e)=>{getValue(e)}}/>
      <span>Male</span>
      <Radio value="male" checked={gender==='male'} color="secondary" onChange={testfun}/>
       <span>Female</span>
      <Radio value="female" checked={gender==='female'} color="secondary" onChange={testfun}/>           

<br></br>
     <FormControl>
      <FormLabel>Gender</FormLabel>
        <RadioGroup
          aria-labelledby="demo-radio-buttons-group-label"
          defaultValue="female"
          name="radio-buttons-group"
        >
          <FormControlLabel value="female" control={<Radio />} label="Female" />
          <FormControlLabel value="male" control={<Radio />} label="Male" />
          <FormControlLabel value="other" control={<Radio />} label="Other" />
        </RadioGroup>
    </FormControl>
<div style={{width:300,margin:40}}>
<Slider color='secondary' valueLabelDisplay="auto" defaultValue={50} step={50} max={200} marks={marks} onChange={getvalue}/>
</div>    
<br></br>

<TextField defaultValue={1234} variant="filled" type="number"/>
<TextField defaultValue="Hello World" variant="filled" type="text" onChange={getdata}/>
<br></br>
<Switch color="primary" size='medium' onChange={getswitchval}/>
<br></br>
 <Box component="span" 
            sx={{ p: 2, border: '1px dashed grey' }}>
            <Button style={{ color: 'green' }}>
                Geeksforgeeks
            </Button>
        </Box>
        <Container maxWidth="sm" style={{backgroundColor:'skyblue'}}>
          <h1>Hello</h1>
        </Container>
          <Container maxWidth="md" style={{backgroundColor:'red'}}>
          <h1>Hello</h1>
        </Container>
          <Container maxWidth="lg" style={{backgroundColor:'yellow'}}>
          <h1>Hello</h1>
        </Container>

    <center>
            <div>
                <h1 style={{ color: "green" }}>GeeksforGeeks</h1>
                <h2>React MUI Grid Layout</h2>
            </div>
            <div style={{ width: "50%" }}>
                <Grid container spacing={3}>
                    <Grid item xs={4}>
                        <Box sx={{ backgroundColor: 'lightgreen', 
                            padding: 1, textAlign: 'center', }}>
                            GeeksforGeeks
                        </Box>
                    </Grid>
                    <Grid item xs={5}>
                        <Box sx={{ backgroundColor: 'lightgreen', 
                            padding: 1, textAlign: 'center', }}>
                            GeeksforGeeks
                        </Box>
                    </Grid>
                    <Grid item xs={5}>
                        <Box sx={{ backgroundColor: 'lightgreen', 
                            padding: 1, textAlign: 'center', }}>
                            GeeksforGeeks
                        </Box>
                    </Grid>
                    <Grid item xs={4}>
                        <Box sx={{ backgroundColor: 'lightgreen', 
                            padding: 1, textAlign: 'center', }}>
                            GeeksforGeeks
                        </Box>
                    </Grid>
                    <Grid item xs={4}>
                        <Box sx={{ backgroundColor: 'lightgreen', 
                            padding: 1, textAlign: 'center', }}>
                            GeeksforGeeks
                        </Box>
                    </Grid>
                    <Grid item xs={5}>
                        <Box sx={{ backgroundColor: 'lightgreen', 
                            padding: 1, textAlign: 'center', }}>
                            GeeksforGeeks
                        </Box>
                    </Grid>
                </Grid>
            </div>
        </center>

        <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh" // full screen height
    >
      <FormControl
        sx={{
          border: "2px solid #1976d2",  // blue border
          borderRadius: 2,              // rounded corners
          p: 3,                         // padding
          textAlign: "center",          // center text
        }}
      >
        <FormLabel>{value}</FormLabel>
        <RadioGroup
          row
          name={value}
          value={value}
          onChange={(e) => setValue(e.target.value)}
        >
          <FormControlLabel value="male" control={<Radio />} label="Male" />
          <FormControlLabel value="female" control={<Radio />} label="Female" />
          <FormControlLabel value="other" control={<Radio />} label="Other" />
        </RadioGroup>
      </FormControl>

        <Stack spacing={2}>
      <Button variant="contained">Button 1</Button>
      <Button variant="outlined">Button 2</Button>
      <Button variant="text">Button 3</Button>
    </Stack>

    <Stack direction="row" spacing={2}>
  <Button variant="contained">Yes</Button>
  <Button variant="outlined">No</Button>
</Stack>
    </Box>
 
   

    </>
 
  )
}

