import { ScrollView, Text, TextInput } from "react-native";
import { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import ClothingCard from "./ClothingCard";

function ClothingPage([]){
    const [clothingData, setClothingData]= useState("")
    const [search, setSearch] = useState("")
    const [loading, setLoading]= useState(true)
    const [erroR, setErroR]= useState("")

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
        .then(response => response.json())
        .then(data => {
            setClothingData(data)
            setLoading(false)
        })
        .catch(error =>{
            setErroR(error)
            setLoading(false)
        });
    },[])

    const filteredProducts=clothingData.filter((item) => item.title.toLowerCase().includes(search.toLowerCase()))

    const displayData=filteredProducts.map((product) =>{
        return <ClothingCard
        key={product.id}
        title={product.title}
        price={product.price}
        description={product.description}
        category={product.category}
        image={product.image}
        />
    })
    if(loading){
        return(
            <Text>
                Loading..
            </Text>
        )
    }
    else if(erroR){
        return(
            <Text>
                Failed to load products
            </Text>
        )

    }


    return(
        <>
        <SafeAreaView>
            <ScrollView>

        <Text>Search Product</Text>
        <TextInput placeholder="search product"
        value={search}
        onChangeText={setSearch}/>

        {search !== "" && filteredProducts.length === 0 && (
            <Text>
                Product not found
            </Text>
        )}
        {displayData}

        </ScrollView>
        </SafeAreaView>
        </>
    )

}
export default ClothingPage