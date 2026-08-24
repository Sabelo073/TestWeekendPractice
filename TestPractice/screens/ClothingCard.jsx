import { Text, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
function ClothingCard({title, price, description, category, image}){

    return(
        <>
        <SafeAreaView>
            <Image source={{uri:image}}
            resizeMode="contain"/>
            <Text>Title:{title}</Text>
            <Text>Price:R{price}</Text>
            <Text>Description:{description}</Text>
            <Text>Category:{category}</Text>
        </SafeAreaView>
        </>
    )
}
export default ClothingCard