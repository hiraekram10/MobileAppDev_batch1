import { Text, View, StyleSheet, ScrollView } from "react-native";
import Card from "@/components/card";
import '../../global.css'

export default function Index() {
const arr =[
  {
  name:'shirt',
  price:658,
  imgUrl :'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwFB0VvedLIfnqMQuTiiirGm3NT9it0EIfO27vptVUDQ&s=10'
},
{
  name:'shoes',
  price:500,
  imgUrl :'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTZuMUTJrlkWWUK1yg2sN1_c80c6lSgRqqByhvSAeReQ&s=10'
},
{
  name:'bag',
  price:3000,
  imgUrl :'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4C7FUgsNrzDz7CiK2zhzqku8G98B6mJGfHKg5XboFqQ&s=10'
},


]



  return (
    <ScrollView style={styles.container}>
    {arr.map((val,i)=>(
<Card key={i} name={val.name} price={val.price} imageUrl={val.imgUrl} />
    ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    
  },
});
