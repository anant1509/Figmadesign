import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import { TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import EvilIcons from '@expo/vector-icons/EvilIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import Feather from '@expo/vector-icons/Feather';
import Octicons from '@expo/vector-icons/Octicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome from '@expo/vector-icons/FontAwesome';

import React from 'react'

const Spices = () => {
  const navigation = useNavigation();
  return (
    <View style={{ flex: 1, paddingTop: 55 }}>
      <View style={styles.spicesitemcontainer}>
        <TouchableOpacity style={styles.spicesbackbtn} onPress={() => { navigation.goBack(); }}>
          <MaterialIcons name='arrow-back' size={25} color='black' />
        </TouchableOpacity>
        <EvilIcons name="search" size={25} color="black" />
      </View>
      <View style={{ paddingHorizontal: 25, marginBottom: 15 }}>
        <View style={styles.spicesheader}>
          <Text style={styles.spicestxt1}>Spices Marketplace</Text>
          <Text style={styles.spicestxt2}>Premium grade agricultural spices sourced directly from trusted cultivators. Available in bulk quantities for global export.</Text>
          <View style={styles.spicesinfo}>
            <View style={{ borderWidth: 1, paddingVertical: 5, paddingHorizontal: 14, borderRadius: 5, borderColor: '#ccc' }}>
              <TouchableOpacity style={styles.spicesbtn}>
                <AntDesign name="align-center" size={20} color="black" />
                <Text style={styles.spicestxt}>Filter</Text>
              </TouchableOpacity >
            </View>
            <View style={{ borderWidth: 1, paddingVertical: 5, paddingHorizontal: 14, borderRadius: 5, borderColor: '#ccc' }}>
              <TouchableOpacity style={styles.spicesbtn}>
                <AntDesign name="align-left" size={20} color="black" />
                <Text style={styles.spicestxt}>Short By</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.spiceitemscontainer}>
          <View style={styles.spicespname}>
            <Image source={require('../../assets/Exportimages/Black Pepper.png')} style={styles.pepperimg} />
            <View style={styles.spicestagname}>
              <Text style={styles.spicesitemtxt}>FEATURED</Text>
            </View>
          </View>
          <View style={styles.spicebname}>
            <Text style={styles.spicebtxt}>Black Pepeer</Text>
            <Feather name="bookmark" size={25} color="black" />
          </View>
          <View style={{ flexDirection: 'row', gap: 10, marginLeft: 20, }}>
            <View style={styles.spiceicon}>
              <Octicons name="verified" size={20} color="black" />
              <Text>Grade A1</Text>
            </View>
            <View style={styles.spiceicon}>
              <MaterialIcons name="location-on" size={24} color="black" />
              <Text>Kerala, IN</Text>
            </View>
          </View>
          <Text style={{ paddingVertical: 10, paddingHorizontal: 20, fontSize: 14, color: '#3F4944' }}>High piperine content black pepper, sun-dried and machine cleaned. Ideal for culinary and…</Text>
          <View style={{ borderBottomWidth: 1, borderColor: '#ccc', marginLeft: 20, marginBottom: 10, marginRight: 20, marginTop: '10' }}></View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 20, marginVertical: 20 }}>
            <View>
              <Text style={{ fontSize: 14, color: '#3F4944' }}>Est.Price / MT</Text>
              <Text style={{ fontSize: 18, fontWeight: '500' }}>$4,200.00</Text>
            </View>
            <View style={{ borderWidth: 1, borderRadius: 4, paddingVertical: 7, paddingHorizontal: '15' }}>
              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', gap: 10, justifyContent: 'center' }} onPress={() => { navigation.navigate('Productdetails') }}>
                <Text style={{ fontSize: 15, fontWeight: '500' }}>Inquire</Text>
                <Feather name='arrow-right' size={20} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.spiceitemscontainer}>
          <View style={styles.spicespname}>
            <Image source={require('../../assets/Exportimages/Turmeric Powder and Roots.png')} style={styles.pepperimg} />
            <View style={styles.spicestagname}>
              <Text style={styles.spicesitemtxt}>ORAGANIC</Text>
            </View>
          </View>
          <View style={styles.spicebname}>
            <Text style={styles.spicebtxt}>Turmeric (salem)</Text>
            <Feather name="bookmark" size={25} color="black" />
          </View>
          <View style={{ flexDirection: 'row', gap: 10, marginLeft: 20, }}>
            <View style={styles.spiceicon}>
              <MaterialCommunityIcons name="flask-empty-outline" size={24} color="black" />
              <Text>3.5% Curaumin</Text>
            </View>
            <View style={styles.spiceicon}>
              <MaterialIcons name="location-on" size={24} color="black" />
              <Text>Tamil Nadu, IN</Text>
            </View>
          </View>
          <Text style={{ paddingVertical: 10, paddingHorizontal: 20, fontSize: 14, color: '#3F4944' }}>Premium Salem variety turmeric fingers and powder, known for rich color and high…</Text>
          <View style={{ borderBottomWidth: 1, borderColor: '#ccc', marginLeft: 20, marginBottom: 10, marginRight: 20, marginTop: '10' }}></View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 20, marginVertical: 20 }}>
            <View>
              <Text style={{ fontSize: 14, color: '#3F4944' }}>Est.Price / MT</Text>
              <Text style={{ fontSize: 18, fontWeight: '500' }}>$1,150.00</Text>
            </View>
            <View style={{ borderWidth: 1, borderRadius: 4, paddingVertical: 7, paddingHorizontal: '15' }}>
              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', gap: 10, justifyContent: 'center' }} onPress={() => { navigation.navigate('Productdetails') }}>
                <Text style={{ fontSize: 15, fontWeight: '500' }}>Inquire</Text>
                <Feather name='arrow-right' size={20} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.spiceitemscontainer}>
          <View style={styles.spicespname}>
            <Image source={require('../../assets/Exportimages/Cumin Seeds.png')} style={styles.pepperimg} />
            <View style={styles.spicestagname}>
              {/* <Text style={styles.spicesitemtxt}>FEATURED</Text> */}
            </View>
          </View>
          <View style={styles.spicebname}>
            <Text style={styles.spicebtxt}>Cumin Seeds</Text>
            <Feather name="bookmark" size={25} color="black" />
          </View>
          <View style={{ flexDirection: 'row', gap: 10, marginLeft: 20, }}>
            <View style={styles.spiceicon}>
              <Octicons name="verified" size={20} color="black" />
              <Text>Grade A1 (99% purify)</Text>
            </View>
            <View style={styles.spiceicon}>
              <MaterialIcons name="location-on" size={24} color="black" />
              <Text>Gujarat, IN</Text>
            </View>
          </View>
          <Text style={{ paddingVertical: 10, paddingHorizontal: 20, fontSize: 14, color: '#3F4944' }}>Machine cleaned, sortex quality cumin seeds with strong aromatic profile. Moisture content…</Text>
          <View style={{ borderBottomWidth: 1, borderColor: '#ccc', marginLeft: 20, marginBottom: 10, marginRight: 20, marginTop: '10' }}></View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 20, marginVertical: 20 }}>
            <View>
              <Text style={{ fontSize: 14, color: '#3F4944' }}>Est.Price / MT</Text>
              <Text style={{ fontSize: 18, fontWeight: '500' }}>$3,800.00</Text>
            </View>
            <View style={{ borderWidth: 1, borderRadius: 4, paddingVertical: 7, paddingHorizontal: '15' }}>
              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', gap: 10, justifyContent: 'center' }} onPress={() => { navigation.navigate('Productdetails') }}>
                <Text style={{ fontSize: 15, fontWeight: '500' }}>Inquire</Text>
                <Feather name='arrow-right' size={20} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View style={styles.spiceitemscontainer}>
          <View style={styles.spicespname}>
            <Image source={require('../../assets/Exportimages/Red Chilli Powder.png')} style={styles.pepperimg} />
            <View style={styles.spicestagname}>
              <Text style={styles.spicesitemtxt}>HIGH HEAT</Text>
            </View>
          </View>
          <View style={styles.spicebname}>
            <Text style={styles.spicebtxt}>Red Chilli Powder</Text>
            <Feather name="bookmark" size={25} color="black" />
          </View>
          <View style={{ flexDirection: 'row', gap: 10, marginLeft: 20, }}>
            <View style={styles.spiceicon}>
              <MaterialCommunityIcons name="test-tube" size={24} color="black" />
              <Text>45k-50k SHU</Text>
            </View>
            <View style={styles.spiceicon}>
              <FontAwesome name="paint-brush" size={24} color="black" />
              <Text>80-100 ASTA</Text>
            </View>
          </View>
          <Text style={{ paddingVertical: 10, paddingHorizontal: 20, fontSize: 14, color: '#3F4944' }}>Premium Salem variety turmeric fingers and powder, known for rich color and high…</Text>
          <View style={{ borderBottomWidth: 1, borderColor: '#ccc', marginLeft: 20, marginBottom: 10, marginRight: 20, marginTop: '10' }}></View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 20, marginVertical: 20 }}>
            <View>
              <Text style={{ fontSize: 14, color: '#3F4944' }}>Est.Price / MT</Text>
              <Text style={{ fontSize: 18, fontWeight: '500' }}>$1,150.00</Text>
            </View>
            <View style={{ borderWidth: 1, borderRadius: 4, paddingVertical: 7, paddingHorizontal: '15' }}>
              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', gap: 10, justifyContent: 'center' }} onPress={() => { navigation.navigate('Inquiry', 'Productdetails') }}>
                <Text style={{ fontSize: 15, fontWeight: '500' }}>Inquire</Text>
                <Feather name='arrow-right' size={20} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  )
}

export default Spices

const styles = StyleSheet.create({
  spicesitemcontainer: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  spicesbackbtn: {
    color: '#000',
    width: 30
  },
  spicesheader: {
    marginTop: 30,
  },
  spicestxt1: {
    fontSize: 30,
    fontWeight: '500',
    color: '#010101',
    marginBottom: 5
  },
  spicestxt2: {
    fontSize: 16,
    color: '#3F4944',
  },
  spicesinfo: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 10
  },
  spicesbtn: {
    flexDirection: 'row',
    gap: 10,
  },
  spicestxt: {
    fontSize: 15,
    color: '#111',
    fontWeight: '500'
  },
  spiceitemscontainer: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 20,
    borderRadius: 10,
    marginHorizontal: 14,
    overflow: 'hidden',
    marginTop: 20
  },
  spicespname: {
    position: 'relative'
  },
  pepperimg: {
    width: '100%',
    height: 200
  },
  spicestagname: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#000',
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  spicesitemtxt: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500'
  },
  spicebname: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    paddingHorizontal: 20,
    alignItems: 'center'
  },
  spicebtxt: {
    fontSize: 18,
    color: '#004532',
    fontWeight: '500'
  },
  spiceicon: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFEEE3',
    marginTop: 5,
    marginBottom: 10,
    paddingVertical: 5,
    paddingHorizontal: 13,
    gap: 5
  }

})