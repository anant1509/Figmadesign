import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import React from 'react'

const Inquirysubmit = () => {
    const navigation = useNavigation();
    return (
        <View style={styles.submitcontainer}>
            <Text style={styles.toptxt}>MHA EXPORT</Text>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.sucessmain}>
                    <View style={styles.sucessmid}>
                        <View style={styles.sucesslast}>
                            <Ionicons name="checkmark-circle" size={35} color="#a6f2d1" />
                        </View>
                    </View>
                </View>
                <Text style={styles.submittxt}>Inquiry Submitted !</Text>
                <Text style={{ fontSize: 16, fontWeight: '400', textAlign: 'center', marginBottom: 5 }}>Your inquiry for Premium Arabica Coffee</Text>
                <Text style={{ fontSize: 18, fontWeight: '500', textAlign: 'center' }}>Beans (Bulk) has been securely sent to ourverified agents.</Text>
                <View style={styles.refcontainer}>
                    <Text style={styles.refname}>REFERENCE ID</Text>
                    <View style={styles.refid}>
                        <Text style={styles.redidtxt}>#REF-88291</Text>
                        <AntDesign name="copy" size={20} color="black" />
                    </View>
                </View>
                <View style={styles.stepscontainer}>
                    <Text style={styles.stepctxt}>Next Steps</Text>
                    <View style={{ borderBottomWidth: 1, borderColor: '#e1e1e1' }}></View>
                    <View style={styles.stepsnumber}>
                        <View style={{ backgroundColor: '#C6E8D4', borderRadius: 8, height: 30, width: 30, padding: 5 }}><Text style={{ textAlign: 'center', fontSize: 16, color: '#4B6959', fontWeight: '700' }}>1</Text></View>
                        <View style={{ paddingRight: 10 }}>
                            <Text style={{ fontSize: 16, color: '#1B1C15', fontWeight: '600', marginBottom: 5 }}>Agents review request</Text>
                            <Text style={{ fontSize: 14, fontWeight: '400', color: '#3F4944' }}>Verified suppliers in the MHA network will evaluate your specific requirements.</Text>
                        </View>
                    </View>
                    <View style={styles.stepsnumber}>
                        <View style={{ backgroundColor: '#C6E8D4', borderRadius: 8, height: 30, width: 30, padding: 5 }}><Text style={{ textAlign: 'center', fontSize: 16, color: '#4B6959', fontWeight: '700' }}>2</Text></View>
                        <View style={{ paddingRight: 10 }}>
                            <Text style={{ fontSize: 16, color: '#1B1C15', fontWeight: '600', marginBottom: 5 }}>Receive notifications for quotes</Text>
                            <Text style={{ fontSize: 14, fontWeight: '400', color: '#3F4944' }}>You will be alerted via email and push notification when initial pricing is ready.</Text>
                        </View>
                    </View>
                    <View style={styles.stepsnumber}>
                        <View style={{ backgroundColor: '#C6E8D4', borderRadius: 8, height: 30, width: 30, padding: 5 }}><Text style={{ textAlign: 'center', fontSize: 16, color: '#4B6959', fontWeight: '700' }}>3</Text></View>
                        <View style={{ paddingRight: 10 }}>
                            <Text style={{ fontSize: 16, color: '#1B1C15', fontWeight: '600', marginBottom: 5 }}>Track status in History</Text>
                            <Text style={{ fontSize: 14, fontWeight: '400', color: '#3F4944' }}>Monitor the progress of all ongoing inquiries from your central dashboard.</Text>
                        </View>
                    </View>
                </View>
                <View style={{ marginHorizontal: 20 }}>
                    <TouchableOpacity style={styles.trackbtn} onPress={() => { navigation.navigate('Inquirydetails') }}>
                        <MaterialCommunityIcons name="map-marker-path" size={24} color="#fff" />
                        <Text style={styles.tracktxt}>Track Inquiry</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.returnbtn} onPress={() => { navigation.navigate('Home') }}>
                        <Text style={styles.rbtntxt}>Return To Dashboard</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    )
}

export default Inquirysubmit

const styles = StyleSheet.create({
    submitcontainer: {
        flex: 1,
        backgroundColor: '#faf9f8',
        padding: 10
    },
    toptxt: {
        textAlign: 'center',
        marginTop: 40,
        fontSize: 24,
        fontWeight: '700',
        color: '#004532',
        marginBottom: 10
    },
    sucessmain: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 150,
        width: 150,
        backgroundColor: '#a6f2d180',
        marginTop: 40,
        marginHorizontal: 100,
        marginBottom: 20
    },
    sucessmid: {
        backgroundColor: '#004532',
        alignItems: 'center',
        paddingVertical: 25,
        paddingHorizontal: 25,
        borderWidth: 3,
        borderRadius: 12,
        borderColor: '#fff',
        elevation: 100,
        shadowColor: '#a6f2d1',
    },
    submittxt: {
        textAlign: 'center',
        fontSize: 30,
        fontWeight: '700',
        color: '#004532',
        marginBottom: 10
    },
    refcontainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        borderWidth: 1,
        backgroundColor: '#ffffff',
        borderColor: "#C1C9BC",
        margin: 20,
        paddingVertical: 20,
        paddingHorizontal: 8,
        borderRadius: 8
    },
    refname: {
        fontSize: 16,
        fontWeight: 'semibold',
        color: '#6F7973'
    },
    refid: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8
    },
    redidtxt: {
        fontSize: 16,
        color: '#004532',
        fontWeight: 'bold'
    },
    stepscontainer: {
        marginHorizontal: 16,
        marginTop: 10,
        marginBottom: 30
    },
    stepctxt: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1B1C15',
        marginBottom: 10
    },
    stepsnumber: {
        flexDirection: 'row',
        gap: 20,
        marginTop: 20
    },
    trackbtn: {
        backgroundColor: '#004532',
        flexDirection: 'row',
        gap: 10,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 12,
        borderRadius: 2,
        marginVertical: 15
    },
    tracktxt: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600'
    },
    returnbtn: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 12,
        borderWidth: 1,
        borderRadius: 2,
        marginBottom: 20
    },
    rbtntxt: {
        color: '#1B1C15',
        fontSize: 16,
        fontWeight: '600'
    }

})