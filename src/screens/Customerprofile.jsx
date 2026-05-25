import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { Image } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import Octicons from '@expo/vector-icons/Octicons';
import Ionicons from '@expo/vector-icons/Ionicons';
import Feather from '@expo/vector-icons/Feather';
import React from 'react'

const Customerprofile = () => {
    const navigation = useNavigation();
    return (
        <View style={styles.customerprofilecontainer}>
            <View style={styles.customerpheader}>
                <TouchableOpacity style={{ paddingBottom: 20, paddingLeft: 20 }} onPress={() => { navigation.navigate('Home') }}>
                    <MaterialIcons name='arrow-back' size={26} color='black' />
                </TouchableOpacity>
            </View>
            <ScrollView>

                <View style={styles.cprofilecontainer}>
                    <View style={styles.imgcontainer}>
                        <Image source={require('../../assets/Exportimages/Customerprofile.jpg')} style={styles.cpimg} />
                        <View style={styles.cptag}>
                            <MaterialIcons name="edit" size={20} color="#fff" />
                        </View>
                    </View>
                    <Text style={styles.cname}>Anil Sharma</Text>
                    <View style={styles.cverifed}>
                        <Octicons name="verified" size={20} color="#004532" />
                        <Text style={styles.cverifiedtxt}>Verified Importer</Text>
                    </View>
                </View>
                <Text style={styles.mcontainertxt}>Management</Text>
                <View style={styles.mitemscontainer}>
                    <TouchableOpacity style={styles.mitembtn}>
                        <View style={styles.mitempname}>
                            <Ionicons name="person-outline" size={24} color="#004532" style={{ backgroundColor: '#55555523', padding: 7, borderRadius: 6 }} />
                            <Text style={styles.mitemptxt}>Edit Profile</Text>
                        </View>
                        <Feather name="chevron-right" size={24} color="black" />
                    </TouchableOpacity>
                    <View style={{ borderWidth: 1, borderColor: '#bec9c217' }}></View>
                    <TouchableOpacity style={styles.mitembtn} >
                        <View style={styles.mitempname}>
                            <MaterialIcons name="notifications-none" size={24} color="#004532" style={{ backgroundColor: '#55555523', padding: 7, borderRadius: 6 }} />
                            <Text style={styles.mitemptxt}>Notification Settings</Text>
                        </View>
                        <Feather name="chevron-right" size={24} color="#004532" />
                    </TouchableOpacity>
                    <View style={{ borderWidth: 1, borderColor: '#bec9c217' }}></View>
                    <TouchableOpacity style={styles.mitembtn}>
                        <View style={styles.mitempname}>
                            <Ionicons name="location-outline" size={24} color="#004532" style={{ backgroundColor: '#55555523', padding: 7, borderRadius: 6 }} />
                            <Text style={styles.mitemptxt}>Saved Adresses</Text>
                        </View>
                        <Feather name="chevron-right" size={24} color="#004532" />
                    </TouchableOpacity>
                    <View style={{ borderWidth: 1, borderColor: '#bec9c217' }}></View>
                    <TouchableOpacity style={styles.mitembtn}>
                        <View style={styles.mitempname}>
                            <MaterialIcons name="lock-outline" size={24} color="#004532" style={{ backgroundColor: '#55555523', padding: 7, borderRadius: 6 }} />
                            <Text style={styles.mitemptxt}>Security & Password</Text>
                        </View>
                        <Feather name="chevron-right" size={24} color="#004532" />
                    </TouchableOpacity>
                    <View style={{ borderWidth: 1, borderColor: '#bec9c217' }}></View>
                    <TouchableOpacity style={styles.mitembtn}>
                        <View style={styles.mitempname}>
                            <Octicons name="question" size={24} color="#004532" style={{ backgroundColor: '#55555523', padding: 7, borderRadius: 6 }} />
                            <Text style={styles.mitemptxt}>Help & Support</Text>
                        </View>
                        <Feather name="chevron-right" size={24} color="#004532" />
                    </TouchableOpacity>
                </View>
                <TouchableOpacity style={styles.logoutbtn} onPress={() => { navigation.goBack() }}>
                    <MaterialIcons name='logout' size={24} color='#93000A' />
                    <Text style={styles.logouttxt}>Logout</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    )
}

export default Customerprofile

const styles = StyleSheet.create({
    customerprofilecontainer: {
        flex: 1,
        backgroundColor: '#faf9f8'
    },
    customerpheader: {
        paddingTop: 50,
        paddingBottom: 20
    },
    cprofilecontainer: {
        alignItems: 'center',
        backgroundColor: '#fff',
        marginHorizontal: 20,
        marginBottom: 20,
        borderRadius: 8,
        borderWidth: 1,
        paddingVertical: 25,
        borderColor: "#DDE5D8"
    },
    imgcontainer: {
        position: 'relative'
    },
    cpimg: {
        width: 110,
        height: 110,
        borderRadius: 15,
        borderWidth: 3,
        borderColor: '#FBFAEE'
    },
    cptag: {
        position: 'absolute',
        bottom: 4,
        right: 4,
        backgroundColor: '#004532',
        borderWidth: 1,
        borderRadius: 5,
        borderColor: '#fff',
    },
    cname: {
        fontSize: 16,
        fontWeight: '600',
        marginTop: 14,
        color: '#1B1C15'
    },
    cverifed: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: '#C6E8D4',
        padding: 8,
        borderRadius: 12,
        marginTop: 10
    },
    cverifiedtxt: {
        fontSize: 14,
        color: '#004532',
        fontWeight: '400'
    },
    mcontainertxt: {
        fontSize: 18,
        fontWeight: '600',
        color: '#004532',
        marginHorizontal: 20,
        marginBottom: 20
    },
    mitemscontainer: {
        backgroundColor: '#ffffff',
        marginHorizontal: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderRadius: 8,
        borderColor: '#DDE5D8'
    },
    mitembtn: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 20,
        marginHorizontal: 20
    },
    mitempname: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10
    },
    mitemptxt: {
        fontSize: 16,
        fontWeight: '500',
    },
    logoutbtn: {
        backgroundColor: '#FFDAD6',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 16,
        marginBottom: 20,
        marginHorizontal: 20,
        borderRadius: 10,
    },
    logouttxt: {
        color: '#93000A',
        fontSize: 16,
        fontWeight: '400',
        marginLeft: 3
    }
})