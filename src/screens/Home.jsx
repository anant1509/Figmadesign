import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Picker } from '@react-native-picker/picker';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import { useNavigation } from '@react-navigation/native';


const Home = () => {
    const navigation = useNavigation();
    const [country, setcountry] = useState('India');
    const [city, setcity] = useState('Mumbai');
    return (
        <View style={styles.homecontainer}>
            <View style={styles.headercontainer}>
                <View style={styles.leftheader}>
                    <Image source={require('../../assets/Exportimages/Icon.png')} style={styles.logo} />
                </View>
                <View style={styles.rightheader}>
                    <Image source={require('../../assets/Exportimages/Logo2.png')} style={styles.logo2} />
                </View>
            </View>

            <View style={styles.filtercontainer}>
                <View style={{ flex: 1 }}>
                    <Text style={styles.ctext}>Country</Text>
                    <View style={styles.countrycontainer}>
                        <Picker selectedValue={country} onValueChange={setcountry}>
                            <Picker.Item label='India' value='india' />
                            <Picker.Item label='USA' value='usa' />
                            <Picker.Item label='UK' value='uk' />
                            <Picker.Item label='UAE' value='uae' />
                            <Picker.Item label='China' value='china' />
                        </Picker>
                    </View>
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={styles.ctext}>City</Text>
                    <View style={styles.citycontainer}>
                        <Picker selectedValue={city} onValueChange={setcity}>
                            <Picker.Item label='Mumbai' value='mumbai' />
                            <Picker.Item label='Delhi' value='delhi' />
                            <Picker.Item label='Ahmedabad' value='ahmedabad' />
                            <Picker.Item label='Surat' value='surat' />
                            <Picker.Item label='Rajkot' value='rajkot' />
                        </Picker>
                    </View>
                </View>
            </View>

            <View style={styles.searchcontainer}>
                <View style={styles.searchbar}>
                    <EvilIcons name="search" size={24} color="black" style={{ marginRight: 5 }} />
                    <TextInput placeholder="Search logistics or products..." style={styles.inputsearch} />
                </View>
            </View>

            <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
                <Text style={styles.servicetxt}>Export Services</Text>
                <View style={styles.servicecontainer}>
                    <TouchableOpacity style={styles.allservices} onPress={() => { navigation.navigate('Agents') }} >
                        <Image source={require('../../assets/Exportimages/CHA.png')} style={styles.serviceimgs} />
                        <Text style={styles.servicename}>CHA</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.allservices} onPress={() => { navigation.navigate('Agents') }}>
                        <Image source={require('../../assets/Exportimages/Shipping Agent.png')} style={styles.serviceimgs} />
                        <Text style={styles.servicename}>Shipping Agent</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.allservices} onPress={() => { navigation.navigate('Agents') }}>
                        <Image source={require('../../assets/Exportimages/Transporter.png')} style={styles.serviceimgs} />
                        <Text style={styles.servicename}>Transporter</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.allservices} onPress={() => { navigation.navigate('Agents') }}>
                        <Image source={require('../../assets/Exportimages/Liner.png')} style={styles.serviceimgs} />
                        <Text style={styles.servicename}>Liner</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.allservices} onPress={() => { navigation.navigate('Agents') }}>
                        <Image source={require('../../assets/Exportimages/Carrier.png')} style={styles.serviceimgs} />
                        <Text style={styles.servicename}>Carrier</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.allservices} onPress={() => { navigation.navigate('Agents') }}>
                        <Image source={require('../../assets/Exportimages/Documentation.png')} style={styles.serviceimgs} />
                        <Text style={styles.servicename}>Documentation</Text>
                    </TouchableOpacity>
                </View>
                <Text style={styles.producttitle}>Product Categories</Text>
                <View style={styles.productcontainer}>
                    <TouchableOpacity style={styles.productname} onPress={() => { navigation.navigate('Spices') }}>
                        <Image source={require('../../assets/Exportimages/Spices.png')} style={styles.productimg} />
                        <Text style={styles.producttxt}>Spices</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.productname} onPress={() => { navigation.navigate('Spices') }}>
                        <Image source={require('../../assets/Exportimages/Food.png')} style={styles.productimg} />
                        <Text style={styles.producttxt}>Food</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.productname} onPress={() => { navigation.navigate('Spices') }}>
                        <Image source={require('../../assets/Exportimages/Agriculture.png')} style={styles.productimg} />
                        <Text style={styles.producttxt}>Agriculture</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.productname} onPress={() => { navigation.navigate('Spices') }}>
                        <Image source={require('../../assets/Exportimages/Dry Fruits.png')} style={styles.productimg} />
                        <Text style={styles.producttxt}>Dry Fruits</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.featuredproductcontainer}>
                    <View style={styles.featureproductname}>
                        <Image source={require('../../assets/Exportimages/Premium Turmeric Powder.png')} style={styles.featureproductimg} />
                        <View style={styles.featuretagname}>
                            <Text style={styles.featuretxt}>Spices</Text>
                        </View>
                    </View>
                    <View style={styles.productinfo}>
                        <Text style={styles.producttxt1}>Premium Turmeric Powder</Text>
                        <Text style={styles.producttxt2}>High curcumin content with a rich golden color, sourced from the finest farms.</Text>
                        <TouchableOpacity style={styles.vbtn} onPress={() => { navigation.navigate('Productdetails') }}>
                            <Text style={styles.vbtntxt}>View Details</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={styles.featuredproductcontainer}>
                    <View style={styles.featureproductname}>
                        <Image source={require('../../assets/Exportimages/Basmati Rice.png')} style={styles.featureproductimg} />
                        <View style={styles.featuretagname}>
                            <Text style={styles.featuretxt}>Agriculture</Text>
                        </View>
                    </View>
                    <View style={styles.productinfo}>
                        <Text style={styles.producttxt1}>Basmati Rice</Text>
                        <Text style={styles.producttxt2}>Extra long-grain, aromatic premium quality rice, perfectly aged</Text>
                        <TouchableOpacity style={styles.vbtn} onPress={() => { navigation.navigate('Productdetails') }}>
                            <Text style={styles.vbtntxt}>View Details</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={styles.featuredproductcontainer}>
                    <View style={styles.featureproductname}>
                        <Image source={require('../../assets/Exportimages/Whole Cashew Nuts.png')} style={styles.featureproductimg} />
                        <View style={styles.featuretagname}>
                            <Text style={styles.featuretxt}>Dry Fruits</Text>
                        </View>
                    </View>
                    <View style={styles.productinfo}>
                        <Text style={styles.producttxt1}>Whole Cashew Nuts</Text>
                        <Text style={styles.producttxt2}>Large, creamy white kernels, meticulously sorted for premium grade</Text>
                        <TouchableOpacity style={styles.vbtn} onPress={() => { navigation.navigate('Productdetails') }}>
                            <Text style={styles.vbtntxt}>View Details</Text>
                        </TouchableOpacity>
                    </View>
                </View>

            </ScrollView>
        </View>
    )
}

export default Home

const styles = StyleSheet.create({
    homecontainer: {
        flex: 1,
        backgroundColor: "#faf9f8"
    },
    headercontainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingLeft: 10,
        paddingRight: 10,
        paddingTop: 25,
        backgroundColor: '#faf9f8',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    leftheader: {
        padding: 8
    },
    rightheader: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    logo: {
        width: 20,
        height: 22,
        resizeMode: 'contain',
        tintColor: 'black'
    },
    logo2: {
        width: 55,
        height: 55,
        resizeMode: 'contain',
        paddingTop: 20

    },
    rightheader: {
        padding: 8
    },
    filtercontainer: {
        flexDirection: 'row',
        paddingHorizontal: 15,
        paddingVertical: 12,
        backgroundColor: '#fff',
        gap: 15
    },
    ctext: {
        fontSize: 13,
        color: '#000',
        marginBottom: 10
    },
    countrycontainer: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        backgroundColor: '#faf9f8',
    },
    citycontainer: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        backgroundColor: '#faf9fa',
    },
    searchcontainer: {
        backgroundColor: '#fff',
        paddingBottom: 13,
        paddingHorizontal: 16
    },
    inputsearch: {
        flex: 1,
        fontSize: 15,
        color: 'black'
    },
    searchbar: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 10,
    },
    servicecontainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 15,
        justifyContent: 'space-between'
    },
    allservices: {
        width: "47%",
        borderRadius: 10,
        backgroundColor: '#fff',
        marginBottom: 14,
        overflow: 'hidden',
        elevation: 2
    },
    servicetxt: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000',
        marginLeft: 15,
        marginTop: 20,
        marginBottom: 12
    },
    serviceimgs: {
        width: '100%',
        height: 100,
    },
    servicename: {
        textAlign: 'center',
        padding: 10,
        fontWeight: '500',
        color: '#000'
    },
    producttitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
        marginLeft: 15,
        marginTop: 20,
        marginBottom: 12
    },
    productcontainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 15,
        justifyContent: 'space-between'
    },
    productname: {
        width: '47%',
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 16,
        elevation: 4

    },
    productimg: {
        width: "100%",
        height: 140
    },
    producttxt: {
        textAlign: 'center',
        padding: 13,
        fontWeight: '600',
        backgroundColor: '#fff'
    },
    featuredproductcontainer: {
        backgroundColor: "#fff",
        marginBottom: 20,
        borderRadius: 12,
        marginHorizontal: 14,
        overflow: 'hidden',
        elevation: 4
    },
    featureproductname: {
        position: 'relative'
    },
    featureproductimg: {
        width: '100%',
        height: 200
    },
    featuretagname: {
        position: 'absolute',
        top: 12,
        left: 12,
        backgroundColor: '#C6E8D4',
        borderRadius: 18,
        paddingHorizontal: 10,
        paddingVertical: 5
    },
    featuretxt: {
        color: '#4B6959',
        fontSize: 13,
        fontWeight: '500'
    },
    productinfo: {
        padding: 17
    },
    producttxt1: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#222'
    },
    producttxt2: {
        fontSize: 15,
        color: '#666',
        marginVertical: 7,
    },
    vbtn: {
        backgroundColor: '#004532',
        borderRadius: 7,
        alignItems: 'center',
        paddingVertical: 12,
        marginTop: 10
    },
    vbtntxt: {
        color: 'white',
        fontSize: 15,
        fontWeight: 'bold'
    }
})



