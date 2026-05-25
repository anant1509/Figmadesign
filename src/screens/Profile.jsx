import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View, ScrollView, Alert } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const Profile = () => {
    const navigation = useNavigation();
    const [islogin, setlogin] = useState(true);
    const [name, setname] = useState('');
    const [email, setemail] = useState('');
    const [phone, setphone] = useState('');
    const [password, setpassword] = useState('');
    const [confirmpassword, setconfirmpassword] = useState('');
    const [role, setrole] = useState('');
    const [country, setcountry] = useState('');
    const [email1, setemail1] = useState('');
    const [password1, setpassword1] = useState('');


    const handleregister = () => {
        if (!name || !email || !phone || !password || !confirmpassword || !role || !country) {
            Alert.alert("Please Fill the all field")
            return;
        }
        if (password !== confirmpassword) {
            Alert.alert('Fill the correct password')
        }
        Alert.alert("Registration Successfull");
        setlogin(true);
        setname(''); setemail(''); setphone(''); setpassword(''); setconfirmpassword(''); setrole(''); setcountry('')
    }

    const handlelogin = () => {
        if (!email1 || !password1) {
            Alert.alert("please fill the all field")
            return;
        }
        Alert.alert('Sucess', 'Login Sucessfull', [
            {
                text: 'Ok',
                onPress: () => navigation.navigate('Customerprofile')
            }
        ])
        setemail1('');
        setpassword1('');
    }

    return (
        <View style={styles.maincontainer}>
            <ScrollView style={{ paddingHorizontal: 20, paddingBottom: 20 }} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: !islogin ? 250 : 80 }}>
                <View style={styles.header}>
                    <Image source={require('../../assets/Exportimages/Logo1.png')} style={styles.logo} />
                    <Text style={styles.signuptext}>{islogin ? 'Login' : 'Signup'}</Text>
                    <Text style={styles.signuptext1}>{islogin ? 'Welcome back to MHA Export' : 'Create your MHA Export Account'}</Text>
                </View>
                <View style={styles.secondcontainer}>
                    {
                        islogin ? (
                            <View style={styles.inputcontainer}>
                                <Text style={styles.inputname}>Email</Text>
                                <TextInput placeholder='Enter your email address' style={styles.nameinput} keyboardType='email-address' value={email1} onChangeText={setemail1} />
                                <Text style={styles.inputname} >Password</Text>
                                <TextInput placeholder='Enter your password' style={styles.nameinput} secureTextEntry value={password1} onChangeText={setpassword1} />
                                <TouchableOpacity style={styles.loginbutton} onPress={handlelogin}>
                                    <Text style={{ color: 'white', textAlign: 'center' }}>Login</Text>
                                </TouchableOpacity>
                            </View>
                        )
                            :
                            (
                                <View>
                                    <Text style={{ fontSize: 15, fontWeight: 500, color: 'black', marginHorizontal: 15 }}>Select Your Role</Text>
                                    <View style={styles.pickerrolecontainer}>
                                        <Picker selectedValue={role} onValueChange={setrole} >
                                            <Picker.Item label='Choose a role' value='' />
                                            <Picker.Item label='User' value='user' />
                                            <Picker.Item label='CHA' value='cha' />
                                            <Picker.Item label='Shipping Agent' value='agent' />
                                            <Picker.Item label='Transporter' value='transporter' />
                                            <Picker.Item label='Liner' value='liner' />
                                            <Picker.Item label='Carrier' value='carrier' />
                                            <Picker.Item label='Documentation' value='documentation' />
                                        </Picker>
                                    </View>
                                    <View style={styles.inputcontainer}>
                                        <Text style={styles.inputname}>FullName</Text>
                                        <TextInput placeholder='Enter your full Name' style={styles.nameinput} value={name} onChangeText={setname} />
                                        <Text style={styles.inputname}>Email</Text>
                                        <TextInput placeholder='Enter your email address' style={styles.nameinput} keyboardType='email-address' value={email} onChangeText={setemail} />
                                        <Text style={styles.inputname}>Phone</Text>
                                        <TextInput placeholder='Enter your phone number' style={styles.nameinput} value={phone} onChangeText={setphone} />
                                        <Text style={styles.inputname}>Country</Text>
                                        <View style={styles.pickercountrycontainer}>
                                            <Picker selectedValue={country} onValueChange={setcountry} >
                                                <Picker.Item label='Select Country' value='' />
                                                <Picker.Item label='India' value='india' />
                                                <Picker.Item label='US' value='usa' />
                                                <Picker.Item label='UK' value='uk' />
                                                <Picker.Item label='UAE' value='uae' />
                                                <Picker.Item label='China' value='china' />
                                            </Picker>
                                        </View>
                                        <Text style={styles.inputname}>Password</Text>
                                        <TextInput placeholder='Create a password' style={styles.nameinput} secureTextEntry value={password} onChangeText={setpassword} />
                                        <Text style={styles.inputname}>Confirm Password</Text>
                                        <TextInput placeholder='Confirm Your password' style={styles.nameinput} secureTextEntry value={confirmpassword} onChangeText={setconfirmpassword} />
                                    </View>

                                    <TouchableOpacity style={styles.registerbutton} onPress={handleregister}>
                                        <Text style={{ color: 'white', textAlign: 'center' }}>Register</Text>
                                    </TouchableOpacity>
                                </View>
                            )

                    }

                    <View style={styles.btncontainer}>
                        <Text>{islogin ? 'Don\'t have an account?' : 'Already have an account?'}</Text>
                        <TouchableOpacity onPress={() => setlogin(!islogin)}>
                            <Text style={{ color: '#000', fontWeight: 'bold', marginLeft: 3 }}>{islogin ? 'Sign Up' : 'Login'}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView >
        </View >
    )
}

export default Profile

const styles = StyleSheet.create({
    maincontainer: {
        flex: 1,
        backgroundColor: '#f8f9fa',
        paddingTop: 50,
    },
    header: {
        alignItems: 'center',
    },
    logo: {
        width: 100,
        height: 90,
        resizeMode: 'contain',
    },
    signuptext: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000'
    },
    signuptext1: {
        fontsize: 17,
        color: '#000',
        marginTop: 5
    },
    secondcontainer: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        backgroundColor: '#ffffff',
        borderRadius: 4,
        marginTop: 15,
        marginBottom: 40
    },
    inputcontainer: {
        marginHorizontal: 15,
    },
    inputname: {
        fontSize: 15,
        fontWeight: 500,
        color: 'black',
        marginTop: 7
    },
    nameinput: {
        borderWidth: 1,
        borderColor: "#ccc",
        marginVertical: 5,
        paddingLeft: 10
    },
    registerbutton: {
        backgroundColor: '#004532',
        padding: 10,
        alignItems: 'center',
        marginTop: 5,
        marginHorizontal: 15,
    },
    loginbutton: {
        backgroundColor: '#004532',
        padding: 10,
        alignItems: 'center',
        marginTop: 5
    },
    btncontainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 10
    },
    pickerrolecontainer: {
        borderWidth: 1,
        borderColor: "#ccc",
        marginVertical: 5,
        marginHorizontal: 15
    },
    pickercountrycontainer: {
        borderWidth: 1,
        borderColor: '#ccc',
        marginVertical: 5,
    },
})
