import React from 'react';

function Grid() {
  return (
        <Box>
            <Grid container sx={{ width: "100%", backgroundColor: "blue" }}>
                <Grid size={{ xs: 5, sm: 5, md: 5, lg: 5, xl: 5 }} sx={{ height: "80px", backgroundColor: "#333333", color: "White", paddingLeft: 4, fontSize: { xs: '9px', sm: '14px', md: '16px', lg: '20px', xl: '20px' } }}><center><b>Course Name : Python</b><br><b>Trainer : Alen </b></br> <br><b>Duration : 2 Month</b></br></center></Grid>
                <Grid size={{ xs: 1.5, sm: 1.5, md: 1.5, lg: 1.5, xl: 1 }} sx={{ height: "80px", backgroundColor: "#333333", fontSize: { xs: '9px', sm: '10px', md: '12px', lg: '20px', xl: '20px', paddingLeft: "2px", color: "white" } }}><center><b>Course Name : C++</b><br><b>Trainer : Meslin </b></br> <br><b>Duration : 6 Month</b></br></center></Grid>
                <Grid size={{ xs: 1.5, sm: 1.5, md: 1.5, lg: 1.5, xl: 1 }} sx={{ height: "80px", backgroundColor: "#333333", fontSize: { xs: '9px', sm: '10px', md: '12px', lg: '20px', xl: '20px', paddingLeft: "2px", color: "white" } }}><center><b>Course Name : C+</b><br><b>Trainer : Prabhu </b></br> <br><b>Duration : 4 Month</b></br></center></Grid>
                <Grid size={{ xs: 1, sm: 1, md: 1, lg: 1, xl: 2 }} sx={{ height: "80px", backgroundColor: "#333333", fontSize: { xs: '9px', sm: '10px', md: '12px', lg: '20px', xl: '20px' }, paddingLeft: "2px", color: "white" }}><center><b>Course Name : Data Base</b><br><b>Trainer : Sharon </b></br> <br><b>Duration : 1 Month</b></br></center></Grid>
                <Grid size={{ xs: 1, sm: 1, md: 1, lg: 1, xl: 1 }} sx={{ height: "80px", backgroundColor: "#333333", fontSize: { xs: '9px', sm: '10px', md: '12px', lg: '20px', xl: '20px' }, paddingLeft: "1px", color: "white" }}><center><b>Course Name : Java</b><br><b>Trainer : Melvin </b></br> <br><b>Duration : 8 Month</b></br></center></Grid>
                <Grid size={{ xs: 2, sm: 2, md: 2, lg: 2, xl: 2 }} sx={{ height: "80px", backgroundColor: "#333333", fontSize: { xs: '9px', sm: '10px', md: '12px', lg: '20px', xl: '20px' }, paddingLeft: "2px", color: "white" }}><center><b>Course Name : Html</b><br><b>Trainer : Vibish </b></br> <br><b>Duration : 4 Month</b></br></center></Grid>
            </Grid>
        </Box>
  );
}

export default Grid;
