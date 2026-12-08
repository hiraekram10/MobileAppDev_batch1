import { View, Text,Button } from 'react-native'
import { useRouter } from 'expo-router'


export default function index() {
// let stuName = "iqra"
// let mynum = 16
let arr = ['saba','sara','saniya','sidra','sana']
const router = useRouter()

const cliclable=()=>{
  router.push('/about')
}


  return (
    // <View>
    //   <Text>{4+5}</Text>
    //   <Text>{stuName}</Text>
    //   <Text>mynum +20</Text>
    //   <Text>hello</Text>
    // </View>
    <View>
   
     
{arr.map((e,i)=>(
<Text key={i}>{e}</Text>
))}
<Button title={'about'} onPress={cliclable}/>

    </View>
  )
}
