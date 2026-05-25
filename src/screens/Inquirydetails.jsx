import { Image, StyleSheet, Text, View } from 'react-native'
import { TouchableOpacity } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native'
import Feather from '@expo/vector-icons/Feather';
import { ScrollView } from 'react-native'
import React from 'react'

const Inquirydetails = () => {
    const navigation = useNavigation();
    return (
        <View style={styles.inquirydetailcontainer}>
            <View style={styles.Inquirydetailsheader}>
                <TouchableOpacity style={{ paddingBottom: 20, paddingLeft: 20 }} onPress={() => { navigation.goBack() }}>
                    <MaterialIcons name='arrow-back' size={26} color='black' />
                </TouchableOpacity>
            </View>
            <View style={{ marginHorizontal: 20, gap: 5 }}>
                <Text style={{ fontSize: 32, fontWeight: '600', color: '#1B1C15' }}>Inquiry History</Text>
                <Text style={{ fontSize: 16, color: '#3F4944', fontWeight: '400' }}>Track and manage your agricultural commodity requests.</Text>
            </View>
            <View>

                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.inquirytab}>
                    <TouchableOpacity style={styles.tab1}>
                        <Text style={styles.tabtxt1}>All</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.tabs}>
                        <Text style={styles.tabtxt}>Pending</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.tabs}>
                        <Text style={styles.tabtxt}>Reviewed</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.tabs}>
                        <Text style={styles.tabtxt}>Responded</Text>
                    </TouchableOpacity>
                </ScrollView>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.firstcard}>
                    <View style={styles.card}>
                        <View style={styles.cardname}>
                            <Image source={require('../../assets/Exportimages/Turmeric Root Thumbnail.png')} />
                            <View>
                                <Text style={styles.cardtxt1}>#UEF-9021</Text>
                                <Text style={styles.cardtxt2}>Premium</Text>
                                <Text style={styles.cardtxt2}>Turmeric</Text>
                            </View>
                        </View>
                        <View style={styles.badge}>
                            <Text style={styles.badgetxt}>Pending</Text>
                        </View>
                    </View>
                    <View style={{ borderWidth: 1, borderColor: '#eae9e9', marginRight: 5, marginLeft: 5 }}></View>
                    <View style={styles.datecontainer}>
                        <View style={styles.date}>
                            <Ionicons name="calendar-clear-outline" size={24} color="black" />
                            <Text style={{ color: '#3F4944', fontSize: 14, fontWeight: '500' }}>Oct 12,2023</Text>
                        </View>
                        <TouchableOpacity style={styles.date}>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: '#004532' }}>View Details</Text>
                            <Feather name="arrow-right" size={22} color="#004532" />
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={styles.firstcard}>
                    <View style={styles.card}>
                        <View style={styles.cardname}>
                            <Image source={require('../../assets/Exportimages/leaf.png')} style={styles.pturimg} />
                            <View>
                                <Text style={styles.cardtxt1}>#UEF-8842</Text>
                                <Text style={styles.cardtxt2}>Oraganic</Text>
                                <Text style={styles.cardtxt2}>Soyabeans</Text>
                            </View>
                        </View>
                        <View style={styles.badge1}>
                            <Text style={styles.badgetxt1}>Responded</Text>
                        </View>
                    </View>
                    <View style={{ borderWidth: 1, borderColor: '#eae9e9', marginRight: 5, marginLeft: 5 }}></View>
                    <View style={styles.datecontainer}>
                        <View style={styles.date}>
                            <Ionicons name="calendar-clear-outline" size={24} color="black" />
                            <Text style={{ color: '#3F4944', fontSize: 14, fontWeight: '500' }}>Oct 12,2023</Text>
                        </View>
                        <TouchableOpacity style={styles.date}>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: '#004532' }}>View Details</Text>
                            <Feather name="arrow-right" size={22} color="#004532" />
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={styles.firstcard}>
                    <View style={styles.card}>
                        <View style={styles.cardname}>
                            <Image source={require('../../assets/Exportimages/Coffee Beans Thumbnail.png')} />
                            <View>
                                <Text style={styles.cardtxt1}>#UEF-8710</Text>
                                <Text style={styles.cardtxt2}>Arabica Cofee</Text>
                                <Text style={styles.cardtxt2}>Beans</Text>
                            </View>
                        </View>
                        <View style={styles.badge2}>
                            <Text style={styles.badgetxt2}>Reviewed</Text>
                        </View>
                    </View>
                    <View style={{ borderWidth: 1, borderColor: '#eae9e9', marginRight: 5, marginLeft: 5 }}></View>
                    <View style={styles.datecontainer}>
                        <View style={styles.date}>
                            <Ionicons name="calendar-clear-outline" size={24} color="black" />
                            <Text style={{ color: '#3F4944', fontSize: 14, fontWeight: '500' }}>Oct 12,2023</Text>
                        </View>
                        <TouchableOpacity style={styles.date}>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: '#004532' }}>View Details</Text>
                            <Feather name="arrow-right" size={22} color="#004532" />
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </View>
    )
}

export default Inquirydetails

const styles = StyleSheet.create({
    inquirydetailcontainer: {
        flex: 1,
        backgroundColor: "#faf9f8"
    },
    Inquirydetailsheader: {
        paddingTop: 50,
        paddingBottom: 20
    },
    inquirytab: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        marginVertical: 10,
        marginHorizontal: 10
    },
    tab1: {
        backgroundColor: '#004532',
        height: 40,
        width: 60,
        borderRadius: 8,
        marginHorizontal: 10,
        justifyContent: 'center'
    },
    tabtxt1: {
        fontSize: 14,
        fontWeight: '600',
        color: '#fff',
        textAlign: 'center',
    },
    tabs: {
        backgroundColor: '#fff',
        height: 40,
        width: 90,
        marginHorizontal: 10,
        borderWidth: 1,
        borderRadius: 8,
        justifyContent: 'center'
    },
    tabtxt: {
        fontSize: 14,
        fontWeight: "600",
        textAlign: 'center'
    },
    firstcard: {
        backgroundColor: '#fff', marginVertical: 10,
        borderWidth: 1,
        marginHorizontal: 20,
        paddingVertical: 24,
        paddingHorizontal: 10,
        borderRadius: 8
    },
    card: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 20

    },
    cardname: {
        flexDirection: 'row',
        gap: 10,
        justifyContent: 'center',
        alignItems: 'center'
    },
    cardtxt1: {
        fontSize: 12,
        fontWeight: '700',
        color: '#6F7973'
    },
    cardtxt2: {
        fontSize: 20,
        fontWeight: '600',
        color: '#1B1C15'
    },
    badge: {
        backgroundColor: '#E4E3D7',
        height: 25,
        borderRadius: 12,
        width: 70,
        alignItems: 'center',
        justifyContent: 'center',
    },
    badgetxt: {
        fontSize: 12,
        fontWeight: '600',
        color: '#3F4944'
    },
    datecontainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: 15,
        marginTop: 10
    },
    date: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5
    },
    badge1: {
        backgroundColor: '#065F46',
        height: 25,
        borderRadius: 12,
        width: 80,
        alignItems: 'center',
        justifyContent: 'center',
    },
    badge2: {
        backgroundColor: '#C6E8D4',
        height: 25,
        borderRadius: 12,
        width: 70,
        alignItems: 'center',
        justifyContent: 'center',
    },
    badgetxt1: {
        fontSize: 12,
        fontWeight: '600',
        color: '#8BD6B7'
    },
    badgetxt2: {
        fontSize: 12,
        fontWeight: '600',
        color: '#4B6959'
    },
})