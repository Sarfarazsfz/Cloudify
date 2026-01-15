import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SevereColdIcon from '@mui/icons-material/SevereCold';
import SunnyIcon from '@mui/icons-material/Sunny';

export default function InfoBox({info}){
    const INIT_URL=
    "https://plus.unsplash.com/premium_photo-1681803640795-5f36419e9c2f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c21va2UlMjB3ZWF0aGVyfGVufDB8fDB8fHww";
    const HOT_URL=
    "https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
    const COLD_URL=
    "https://media.istockphoto.com/id/533292615/photo/alley-in-snowy-morning.webp?a=1&b=1&s=612x612&w=0&k=20&c=lWg4-TOkhEYtApLovZTgr8Gl4hCl1ttNVXNQjRJ161c=";
    const RAIN_URL=
    "https://media.istockphoto.com/id/1476190237/photo/summer-rain-raindrops-bad-weather-depression.webp?a=1&b=1&s=612x612&w=0&k=20&c=AqmeafeXtSEbnuq1mxdDr9nSrXunta3huhlXpLRMnes=";
    
    
    return(
        <div className="InfoBox">
            <div className='cardContainer'>
            <Card sx={{ maxWidth: 345 }}>
        <CardActionArea>
        <CardMedia
            component="img"
            height="140"
            image={
                info.humidity>80
                ? RAIN_URL
                : info.temp > 15
                ? HOT_URL
                : COLD_URL
            }
            alt="green iguana"
        />
        <CardContent>
            <Typography gutterBottom variant="h5" component="div">
                {info.city}{
                info.humidity>80
                ? <ThunderstormIcon/>
                : info.temp > 15
                ? <SunnyIcon/>
                : <SevereColdIcon/>
            }
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }} component = {"span"} >
                <p>Temperature={info.temp}&deg;C</p>
                <p>Humidity={info.humidity}</p>
                <p>Min Temp = {info.tempMin}&deg;C</p>
                <p>Max Temp = {info.tempMax}&deg;C</p>
                <p>The weather can be described as <b>{info.weather} </b>and feels like {info.feels_like}&deg;C </p>
            </Typography>
        </CardContent>
        </CardActionArea>
    </Card>
    </div>
    </div>
    )
}