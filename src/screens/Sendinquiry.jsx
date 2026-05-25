import { Alert, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { TouchableOpacity } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import Ionicons from '@expo/vector-icons/Ionicons';
import Feather from '@expo/vector-icons/Feather';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Image } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react'

const Sendinquiry = () => {
    const navigation = useNavigation();
    const [pname, setpname] = useState("");
    const [quantity, setquantity] = useState("");
    const [price, setprice] = useState("");
    const [port, setport] = useState("");
    const [country, setcountry] = useState("");
    const [dport, setdport] = useState("");
    const [msg, setmsg] = useState("");

    const handlesubmitbtn = () => {
        if (!pname || !quantity || !price || !port || !country || !dport || !msg) {
            Alert.alert("Please fill the all field")
            return;
        }
        navigation.navigate('Inquirysubmit')
        setcountry(''), setdport(''), setmsg(''), setpname(''), setport(''), setprice(''), setquantity('')
    }

    return (
        <View style={styles.sendinquirycontainer}>
            <View style={styles.sendinquiryheadercontainer}>
                <TouchableOpacity style={styles.inquirybackbtn} onPress={() => { navigation.goBack(); }}>
                    <MaterialIcons name='arrow-back' size={26} color='#004532' />
                    <Text style={{ fontSize: 16, color: '#004532', fontWeight: '700' }}>Send Inquiry</Text>
                </TouchableOpacity>
                <MaterialIcons name='notifications-none' size={25} color='#004532' />
            </View>
            <View style={styles.inquirycname}>
                <View style={styles.inquiryV}>
                    <Ionicons name="shield-checkmark-outline" size={22} color="white" />
                </View>
                <View>
                    <Text style={styles.inquiryVtxt2}>Secure Global Trade</Text>
                    <Text style={styles.inquiryVtxt1}>Rapid Quotation within 2 hours</Text>
                </View>
            </View>
            <ScrollView showsVerticalScrollIndicator={false} style={{ marginBottom: 10 }}>
                <View style={styles.tradeheader}>
                    <Feather name="archive" size={22} color="#004532" />
                    <Text style={styles.tradetxt}>TRADE ITEMS</Text>
                </View>
                <View style={styles.productsinputcontainer}>
                    <Text style={styles.productsname}>Product / Service Name</Text>
                    <TextInput placeholder='e.g Premium Arabica Coffe Beans ' placeholderTextColor='#bec9c2' style={styles.productsinput} value={pname} onChangeText={setpname} />
                    <Text style={styles.productsname}>Quantity (MT)</Text>
                    <TextInput placeholder='0.00' style={styles.productsinput} placeholderTextColor='#bec9c2' value={quantity} onChangeText={setquantity} keyboardType='numeric' />
                    <Text style={styles.productsname}>Target Price (per MT)</Text>
                    <TextInput placeholder='$ 0.00' style={styles.productsinput} placeholderTextColor='#bec9c2' value={price} onChangeText={setprice} keyboardType='numeric-pad' />
                </View>

                <View style={styles.tradeheader}>
                    <Feather name="truck" size={24} color="#004532" />
                    <Text style={styles.tradetxt}>LOGISTICS</Text>
                </View>
                <View style={styles.productsinputcontainer}>
                    <Text style={styles.productsname}>Origin Port</Text>
                    <TextInput placeholder='Select port' style={styles.productsinput} placeholderTextColor='#bec9c2' value={port} onChangeText={setport} />
                    <Text style={styles.productsname}>Destination Country</Text>
                    <View style={styles.productsinputc}>
                        <Picker selectedValue={country} onValueChange={setcountry}>
                            <Picker.Item label='Select Country' value='' />
                            <Picker.Item label='India' value='india' />
                            <Picker.Item label='USA' value='usa' />
                            <Picker.Item label='UK' value='uk' />
                            <Picker.Item label='UAE' value='uae' />
                            <Picker.Item label='China' value='china' />
                        </Picker>
                    </View>
                    <Text style={styles.productsname}>Detination Port (Entry Port)</Text>
                    <TextInput placeholder='Specify entry port' style={styles.productsinput} placeholderTextColor='#bec9c2' value={dport} onChangeText={setdport} />
                </View>
                <View style={styles.tradeheader}>
                    <MaterialCommunityIcons name="note-text-outline" size={24} color="#004532" />
                    <Text style={styles.tradetxt}>ADDITIONAL DETAILS</Text>
                </View>
                <View style={styles.productsinputcontainer}>
                    <Text style={styles.productsname}>Message Details</Text>
                    <TextInput placeholder='Provide specific shipping requirements, preferred schedule,or special handling...' value={msg} onChangeText={setmsg} placeholderTextColor="#6B7280" multiline={true} textAlignVertical='top' numberOfLines={10} style={styles.messageinput} />
                </View>
                <TouchableOpacity style={styles.submitbtn} onPress={() => handlesubmitbtn()}>
                    <MaterialIcons name="send" size={24} color="white" />
                    <Text style={styles.sbtntxt}>Submit Inquiry</Text>
                </TouchableOpacity>
                <View style={styles.globalserchcontainer}>
                    <View style={styles.globalserchname}>
                        <Image source={require('../../assets/Exportimages/globaltradebottomimg.png')} style={styles.globalimg} />
                        <View style={styles.globaltxtname}>
                            <Text style={styles.globalserchtxt1}>MHA EXPORT Global Reach</Text>
                            <Text style={styles.globalserchtxt2}>Connecting premium producers to the world's most demanding markets through sustainable and transparent trade paths.</Text>

                        </View>
                    </View>
                </View>
            </ScrollView>
        </View>
    )
}

export default Sendinquiry

const styles = StyleSheet.create({
    sendinquirycontainer: {
        flex: 1,
        backgroundColor: '#faf9f8',
        paddingTop: 55,
    },
    sendinquiryheadercontainer: {
        paddingHorizontal: 20,
        flexDirection: 'row',
        justifyContent: "space-between"
    },
    inquirybackbtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10
    },
    inquirycname: {
        flexDirection: 'row',
        gap: 10,
        backgroundColor: '#eaeaea',
        alignItems: 'center',
        padding: 18,
        borderWidth: 1,
        borderColor: '#C6E8D4',
        borderRadius: 12,
        marginVertical: 22,
        marginHorizontal: 20
    },
    inquiryV: {
        backgroundColor: '#004532',
        paddingVertical: 9,
        paddingHorizontal: 4,
        borderRadius: 5
    },
    inquiryVtxt2: {
        fontSize: 18,
        color: '#004532',
        fontWeight: '500'
    },
    inquiryVtxt1: {
        fontSize: 14,
        color: '#004532',
    },
    tradeheader: {
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
        marginLeft: 20
    },
    tradetxt: {
        fontSize: 16,
        color: '#004532',
        fontWeight: '500'
    },
    productsinputcontainer: {
        marginVertical: 15,
        marginHorizontal: 15
    },
    productsname: {
        color: '#3F4944',
        fontSize: 16,
        fontWeight: '600'
    },
    productsinput: {
        backgroundColor: '#ffffff',
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#bec9c2',
        paddingVertical: 12,
        paddingHorizontal: 13,
        marginBottom: 10,
        marginTop: 5,
        color: '#000'
    },
    productsinputc: {
        backgroundColor: '#ffffff',
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#bec9c2',
        paddingHorizontal: 13,
        marginBottom: 10,
        marginTop: 5,
        color: '#000'
    },
    messageinput: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#bec9c2',
        marginTop: 10,
        fontSize: 16,
        paddingHorizontal: 10,
        height: 125
    },
    submitbtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        borderRadius: 8,
        backgroundColor: '#004532',
        paddingTop: 14,
        paddingBottom: 14,
        marginHorizontal: 16,
    },
    sbtntxt: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700'
    },
    globalserchcontainer: {
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: '#ccc',
        marginBottom: 20,
        borderRadius: 10,
        marginHorizontal: 14,
        overflow: 'hidden',
        marginTop: 20,
    },
    globalserchname: {
        position: 'relative'
    },
    globaltxtname: {
        width: '100%',
        height: '100%',
        position: 'absolute',
        bottom: 25,
        left: 1,
        paddingHorizontal: 13,
        paddingTop: 110,
        gap: 5,
        backgroundColor: '#0000003a'
    },
    globalserchtxt1: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700'
    },
    globalserchtxt2: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '400'
    },
    globalimg: {
        width: '100%',
        height: 200,
    },



})