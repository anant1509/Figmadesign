import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { TouchableOpacity } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { useNavigation } from '@react-navigation/native'
import { Image } from 'react-native'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Ionicons from '@expo/vector-icons/Ionicons'

const Productdetails = () => {
    const navigation = useNavigation();
    const moisure = "< 10%Max"
    return (
        <View style={styles.productdetailscontainer}>
            <View style={styles.profiledetailsheader}>
                <TouchableOpacity style={{ paddingBottom: 20, paddingLeft: 20 }} onPress={() => { navigation.goBack() }}>
                    <MaterialIcons name='arrow-back' size={25} color='black' />
                </TouchableOpacity>
                <View style={{ borderBottomWidth: 1, borderColor: '#ccc' }}></View>
            </View>
            <ScrollView>
                <View style={styles.productdetailicontainer}>
                    <View style={styles.productpname}>
                        <Image source={require('../../assets/Exportimages/turmeric.png')} style={styles.turmericimg} />
                        <View style={styles.producttagname}>
                            <MaterialIcons name='verified' size={20} color='#004532' />
                            <Text style={styles.productditemtxt}>Grade A1 Verified</Text>
                        </View>
                    </View>
                </View>
                <View style={{ padding: 18, paddingBottom: 25 }}>
                    <Text style={{ fontSize: 28, fontWeight: '600' }}>Premium Turmeric</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 15, gap: 10 }}>
                        <MaterialCommunityIcons name="sprout" size={20} color="black" />
                        <Text style={{ fontSize: 16 }}>Alleppecy Finger Quality</Text>
                    </View>
                </View>
                <View style={{ paddingLeft: 20 }}>
                    <Text style={{ fontSize: 20, fontWeight: '600' }}>Technical Specifications</Text>
                </View>
                <View style={styles.specificationcontainer}>
                    <View style={styles.specificationdetail}>
                        <Ionicons name='location' size={24} color="#004532" />
                        <Text style={styles.specifiname}>ORIGIN</Text>
                        <Text style={styles.slocation}>Nizamabad, India</Text>
                    </View>
                    <View style={styles.specificationdetail}>
                        <Ionicons name='flask' size={24} color="#004532" />
                        <Text style={styles.specifiname}>CURCUMIN</Text>
                        <Text style={styles.slocation}>5%+ Content</Text>
                    </View>
                    <View style={styles.specificationdetail}>
                        <Ionicons name='water' size={24} color="#004532" />
                        <Text style={styles.specifiname}>MOISURE</Text>
                        <Text style={styles.slocation}>{moisure}</Text>
                    </View>
                    <View style={styles.specificationdetail}>
                        <MaterialCommunityIcons name='medal-outline' size={24} color="#004532" />
                        <Text style={styles.specifiname}>GRADE</Text>
                        <Text style={styles.slocation}>Export Quality</Text>
                    </View>
                </View>
                <Text style={{ marginLeft: 20, fontSize: 24, fontWeight: '500' }}>Product Overview</Text>
                <View style={{ marginHorizontal: 20, borderWidth: 1, padding: 20, marginTop: 20, borderColor: "#ccc", marginBottom: 20, borderRadius: 10 }}>
                    <Text style={styles.productotxt}>Sourced directly from the fertile regions of Nizamabad, this Premium Grade A1 Turmeric offers exceptional curcumin levels and a robust, earthy aroma profile.Processed under strict temperature-controlled environments to preserve essential volatile oils, it is perfectly suited for high-end culinary applications, pharmaceutical extraction, and international cosmetic manufacturing.The Alleppey Finger specification guarantees a deep, uniform golden color and minimal fibrous content.</Text>
                </View>
                <View>
                    <TouchableOpacity style={styles.ibtn} onPress={()=>{navigation.navigate('Inquiry','Sendinquiry')}}>
                        <Ionicons name='paper-plane' color='#fff' size={20} />
                        <Text style={styles.ibtntxt}>Send Inquiry</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    )
}

export default Productdetails

const styles = StyleSheet.create({
    productdetailscontainer: {
        flex: 1,
        backgroundColor: '#faf9f8'
    },
    profiledetailsheader: {
        paddingTop: 55,
        paddingBottom: 20,
    },
    productdetailicontainer: {
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: '#ccc',
        marginBottom: 20,
        borderRadius: 10,
        marginHorizontal: 14,
        overflow: 'hidden',
        marginTop: 20
    },
    productpname: {
        position: 'relative'
    },
    turmericimg: {
        width: '100%',
        height: 200
    },
    producttagname: {
        position: 'absolute',
        bottom: 20,
        left: 18,
        backgroundColor: '#fff',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#004532',
        paddingHorizontal: 13,
        paddingVertical: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 5
    },
    productditemtxt: {
        color: '#004532',
        fontSize: 12,
        fontWeight: '500'
    },
    productheader: {
        height: 190,
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        overflow: 'hidden',
        marginBottom: 10,
    },
    specificationcontainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 13,
        gap: 12,
        marginBottom: 32,
        alignItems: 'center',
        marginTop: 30
    },
    specificationdetail: {
        backgroundColor: '#eaeaea',
        width: '47%',
        borderRadius: 10,
        padding: 40,
    },
    specifiname: {
        fontSize: 14,
        fontWeight: '500',
        marginBottom: 15
    },
    productotxt: {
        fontSize: 17,
        color: '#3F4944'
    },
    ibtn: {
        backgroundColor: "#004532",
        marginHorizontal: 20,
        height: 50,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap:10,
        marginBottom:20
    },
    ibtntxt:{
        color:'#fff',
        fontSize:18,
        fontWeight:'600'
    }


})