import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import AntDesign from '@expo/vector-icons/AntDesign';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { ScrollView } from 'react-native';



const AgentProfiles = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.agentprofilecontainer}>
      <View style={styles.agentprofileheader}>
        <TouchableOpacity style={styles.agentpbackbtn} onPress={() => { navigation.goBack() }}>
          <MaterialIcons name='arrow-back' size={25} color='black' />
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.mainprofilecontainer} showsVerticalScrollIndicator={false}>
        <View style={{ borderWidth: 1, borderColor: "#ccc", borderRadius: 5, }}>
          <Image source={require('../../assets/Exportimages/Banner.png')} resizeMode='cover' style={styles.bannerimg} />
          <View style={styles.agentheader}>
            <View style={styles.shipcontainer}>
              <FontAwesome6 name="ship" size={24} color="white" />
            </View>
          </View>

          <View style={styles.tagcontainer}>
            <View style={styles.tagfname}>
              <Text style={styles.tagctxt}>SHIPPING AGENT</Text>
            </View>
            <View style={styles.locationcontainer}>
              <MaterialIcons name='location-on' color='black' />
              <Text style={styles.locationtxt}>Chennai Port</Text>
            </View>
          </View>
          <Text style={styles.profiletxt1}>Global Marine</Text>
          <Text style={styles.profiletxt2}>Logistics</Text>

          <TouchableOpacity style={styles.inquirybtn} onPress={() => { navigation.navigate('Inquiry', 'Sendinquiry') }}>
            <MaterialIcons name='send' color='white' size={20} />
            <Text style={styles.inquirytxt}>Inquire</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.contactcontainer}>
          <Text style={styles.contactheader}>CONTACT INFORMATION</Text>
          <View style={styles.contacticontainer}>
            <MaterialIcons name='call' size={22} color='Green' style={styles.contacticon} />
            <View>
              <Text style={styles.contacttxt1}>+91 44 2536 7890</Text>
              <Text style={styles.contacttxt2}>PrimaryLine (24/7)</Text>
            </View>
          </View>
          <View style={styles.contacticontainer}>
            <MaterialIcons name='mail' size={22} color='Green' style={styles.contacticon} />
            <View>
              <Text style={styles.contacttxt1}>operations@ml-ahennai.in</Text>
              <Text style={styles.contacttxt2}>Freight & Logistics</Text>
            </View>
          </View>
          <View style={styles.contacticontainer}>
            <FontAwesome name='building' size={22} color='Green' style={styles.contacticon} />
            <View>
              <Text style={styles.contacttxt1}>Port Trust Buileini,Rajaji Salai</Text>
              <Text style={styles.contacttxt2}>Chennai, Tamil Nadu 600001, India</Text>
            </View>
          </View>
          <View style={{ borderWidth: 1, marginTop: 20, borderColor: '#Ccc' }}></View>

          <View style={styles.cbottomcontainer}>
            <Text style={styles.btxt}>Current Status</Text>
            <View style={styles.btxtcontainer}>
              <View style={styles.dot}></View>
              <Text style={styles.btxt1}>Accepting Cargo</Text>
            </View>
          </View>
        </View>
        <View style={styles.overviewcontainer}>
          <AntDesign name='info-circle' size={28} />
          <Text style={styles.overviewtxt}>Network Overview</Text>
        </View>
        <View style={styles.overviewtxtsection}>
          <Text style={styles.overviewstxt1}>Global Marine leverages a comprehensive global sea and air freight network to deliver seamless supply chain solutions. with a strategic focus on Agri-Mordern and industrial shipments, we ensure high-precision handling of sensitive cargo through the busy corridors of chennai Port</Text>
          <Text style={styles.overviewstxt2}>Established in 1998, our extends across major APAC and European terminals, offering robust tracking and dedicated account management for enterprise clients</Text>
        </View>

        <View style={styles.credentialsheader}>
          <Ionicons name="shield-checkmark-outline" size={28} color="#2e7d32" />
          <Text style={styles.overviewtxt}>Crendentials</Text>
        </View>
        <View style={styles.credentialscontainer}>
          <View style={styles.credentailitems}>
            <FontAwesome6 name="shield" size={24} color="#004532" />
            <View>
              <Text style={styles.credentailtxt1}>Custom Border Licence</Text>
              <Text style={styles.credentailtxt2}>CBL-CHN-44921-A</Text>
            </View>
          </View>
          <View style={styles.credentailitems}>
            <SimpleLineIcons name="badge" size={24} color="#004532" />
            <View>
              <Text style={styles.credentailtxt1}>AEO Certified Tier 2</Text>
              <Text style={styles.credentailtxt2}>Authorized Economic Operator</Text>
            </View>
          </View>
          <View style={styles.credentailitems}>
            <MaterialCommunityIcons name="leaf" size={24} color="#004532" />
            <View>
              <Text style={styles.credentailtxt1}>ISO 14001:2015</Text>
              <Text style={styles.credentailtxt2}>Environmental Mgmt System</Text>
            </View>
          </View>
        </View>
        <View style={styles.credentialsheader}>
          <MaterialIcons name="miscellaneous-services" size={24} color="#004532" />
          <Text style={styles.overviewtxt}>Core Services</Text>
        </View>
        <View style={styles.coreservices}>
          <MaterialIcons name="inventory" size={30} color="#004532" />
          <Text style={styles.servicetxt}>FCL & LCL Freight</Text>
          <Text style={styles.servicetxt1}>Comprehensive Full Container Load and Less than Container Load services.Optimized routing and competitive rates for both inbound and outbound international shipping </Text>
        </View>
        <View style={styles.coreservices}>
          <FontAwesome5 name="truck" size={30} color="#004532" />
          <Text style={styles.servicetxt}>Door-to-Door Delivery</Text>
          <Text style={styles.servicetxt1}>End-to-end logistics solutions ensuring your cargo moves securely from the manufacturer's facility directly to the final destination warehouse without friction.</Text>
        </View>
        <View style={[styles.coreservices, { marginBottom: '20' }]}>
          <MaterialCommunityIcons name="usb-c-port" size={30} color="#004532" />
          <Text style={styles.servicetxt}>Port Handling & Clearance</Text>
          <Text style={styles.servicetxt1}>Specialized expertise in negotiating Chennai Port operations. We manage stevedoring, heavy-lift coordination, and rapid customs clearance protocols to minimize demurrage and ensure strict compliance with agricultural export standards.</Text>
        </View>
      </ScrollView>
    </View>
  )
}

export default AgentProfiles

const styles = StyleSheet.create({
  agentprofilecontainer: {
    flex: 1,
    backgroundColor: '#faf9f8',
    padding: 2
  },
  agentprofileheader: {
    paddingTop: 55,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  bannerimg: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  mainprofilecontainer: {
    paddingHorizontal: 18,
  },
  agentheader: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    marginTop: -40,
  },
  shipcontainer: {
    width: 60,
    height: 60,
    borderWidth: 3,
    borderColor: '#fff',
    borderRadius: 10,
    backgroundColor: '#004532',
    justifyContent: 'center',
    alignItems: 'center'
  },
  tagcontainer: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 20
  },
  tagfname: {
    backgroundColor: '#C6E8D4',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 15
  },
  tagctxt: {
    color: '#004532',
    fontSize: 13,
    fontWeight: '500'
  },
  locationcontainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5, backgroundColor: 'lightgray',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5
  },
  locationtxt: {
    color: '#000',
    fontSize: 13,
    fontWeight: '500'
  },
  profiletxt1: {
    marginTop: 10,
    marginLeft: 40,
    fontSize: 25,
    fontWeight: '600'
  },
  profiletxt2: {
    marginLeft: 40,
    fontSize: 25,
    fontWeight: '600'
  },
  inquirybtn: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    backgroundColor: '#004532',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 6,
    marginTop: 15,
    marginLeft: 40,
    marginRight: 150,
    marginBottom: 30
  },
  inquirytxt: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '500'
  },
  contactcontainer: {
    padding: 20,
    marginTop: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10
  },
  contactheader: {
    fontSize: 20,
    fontWeight: "600",
    color: "#000",
    marginBottom: 15,
    alignItems: 'center'
  },
  contacticontainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
    gap: 10
  },
  contacticon: {
    width: 20
  },
  contacttxt1: {
    fontSize: 16,
    fontWeight: "500",
    color: '#000'
  },
  contacttxt2: {
    fontSize: 14,
    color: "#676767"
  },
  cbottomcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15
  },
  btxt: {
    color: '#333',
    fontSize: 16,
    fontWeight: '500'
  },
  btxtcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: '#C6E8D4',
    paddingVertical: 5,
    paddingHorizontal: 10
  },
  dot: {
    height: 10,
    width: 10,
    backgroundColor: '#004532',
    borderRadius: 5,
    marginRight: 5
  },
  btxt1: {
    fontWeight: '500',
    fontSize: 13,
    color: '#004532'
  },
  overviewcontainer: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  overviewtxt: {
    fontSize: 20,
    fontWeight: '600'
  },
  overviewtxtsection: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginTop: 16,
    padding: 18,
    backgroundColor: '#ffffff'
  },
  overviewstxt1: {
    fontSize: 18,
    fontWeight: '400',
    color: '#000',
    paddingBottom: 10
  },
  overviewstxt2: {
    fontSize: 15,
    color: '#676767',
    fontWeight: '400'
  },
  credentialsheader: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  credentialscontainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 20,
    marginTop: 20,
    borderRadius: 5,
    backgroundColor: "#ffff"
  },
  credentailitems: {
    backgroundColor: "#e9e2e2",
    flexDirection: 'row',
    borderRadius: 7,
    padding: 20,
    marginBottom: 18,
    alignItems: 'center',
    gap: 10
  },
  credentailtxt1: {
    fontSize: 16,
    fontWeight: '500'
  },
  credentailtxt2: {
    fontSize: 14,
    color: '#000',
  },
  coreservices: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderRadius: 5,
    borderColor: '#ccc',
    marginTop: 20,
    padding: 20,
    gap: 10
  },
  servicetxt: {
    fontSize: 20,
    fontWeight: '500',
    color: 'black'
  },
  servicetxt1: {
    fontSize: 15,
    color: '#3F4944'
  }






})