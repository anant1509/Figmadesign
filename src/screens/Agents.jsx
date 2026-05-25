import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { TextInput } from 'react-native';

const Agents = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.agentcontainer}>
      <View style={styles.agentheader}>
        <TouchableOpacity style={styles.agentbackbtn} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={25} color="black" />
        </TouchableOpacity>
        <Text style={styles.headertxt}>Transport Agents</Text>
      </View>

      <View style={styles.searchcontainer}>
        <View style={styles.searchinput}>
          <MaterialIcons name="search" size={25} color="#555" style={styles.searchicon} />
          <TextInput placeholder='Search agents by name or specialty' />
        </View>
      </View>

      <ScrollView style={styles.agentscardcontainer}>
        <View style={styles.agentsnamecontainers}>
          <View style={styles.agentcardheader}>
            <Image source={require('../../assets/Exportimages/Agentimg3.png')} style={styles.agentimg} />
            <View style={styles.agentinfo}>
              <Text style={styles.agentcname}>Swift Cutoms</Text>
              <Text style={styles.agentsname}>Clear</Text>
              <View style={styles.tag}>
                <Text style={styles.tagname}>Transport</Text>
              </View>
            </View>
          </View>
          <View style={styles.agentcard}>
            <View style={styles.carditem}>
              <MaterialIcons name='verified' size={18} color='#010101' />
              <Text style={styles.carditemtxt}>150+ Clearances</Text>
            </View>
            <View style={styles.carditem}>
              <MaterialIcons name='location-on' size={18} color='#010101' />
              <Text style={styles.carditemtxt}>Mumbai Port</Text>
            </View>
          </View>
          <View style={styles.inquirycontainer}>
            <TouchableOpacity style={styles.inquirybtn} onPress={() => { navigation.navigate('Inquiry', 'Sendinquiry') }}>
              <Text style={styles.inquirybtntxt}>Send Inquiry</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnicon}>
              <MaterialIcons name='call' size={20} color='#010101' />
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={() => { navigation.navigate('AgentProfiles') }}>
            <Text style={styles.profiletxt}> View Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.agentsnamecontainers}>
          <View style={styles.agentcardheader}>
            <Image source={require('../../assets/Exportimages/Agentimg1.png')} style={styles.agentimg} />
            <View style={styles.agentinfo}>
              <Text style={styles.agentcname}>Global Freight</Text>
              <Text style={styles.agentsname}>Forwarders</Text>
              <View style={styles.tag}>
                <Text style={styles.tagname}>Transport</Text>
              </View>
            </View>
          </View>
          <View style={styles.agentcard}>
            <View style={styles.carditem}>
              <MaterialIcons name='verified' size={18} color='#010101' />
              <Text style={styles.carditemtxt}>300+ Clearances</Text>
            </View>
            <View style={styles.carditem}>
              <MaterialIcons name='location-on' size={18} color='#010101' />
              <Text style={styles.carditemtxt}>Chennai Port</Text>
            </View>
          </View>
          <View style={styles.inquirycontainer}>
            <TouchableOpacity style={styles.inquirybtn} onPress={() => { navigation.navigate('Inquiry', 'Sendinquiry') }}>
              <Text style={styles.inquirybtntxt}>Send Inquiry</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnicon}>
              <MaterialIcons name='call' size={20} color='#010101' />
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={() => { navigation.navigate('AgentProfiles') }}>
            <Text style={styles.profiletxt}> View Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.agentsnamecontainers}>
          <View style={styles.agentcardheader}>
            <Image source={require('../../assets/Exportimages/Agentimg2.png')} style={styles.agentimg} />
            <View style={styles.agentinfo}>
              <Text style={styles.agentcname}>Precision Logistics</Text>
              <View style={styles.tag}>
                <Text style={styles.tagname}>Transport</Text>
              </View>
            </View>
          </View>
          <View style={styles.agentcard}>
            <View style={styles.carditem}>
              <MaterialIcons name='verified' size={18} color='#010101' />
              <Text style={styles.carditemtxt}>550+ Clearances</Text>
            </View>
            <View style={styles.carditem}>
              <MaterialIcons name='location-on' size={18} color='#010101' />
              <Text style={styles.carditemtxt}>Kolkata Port</Text>
            </View>
          </View>
          <View style={styles.inquirycontainer}>
            <TouchableOpacity style={styles.inquirybtn} onPress={() => { navigation.navigate('Inquiry','Sendinquiry') }}>
              <Text style={styles.inquirybtntxt}>Send Inquiry</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnicon}>
              <MaterialIcons name='call' size={20} color='#010101' />
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={() => { navigation.navigate('AgentProfiles') }}>
            <Text style={styles.profiletxt}> View Profile</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  )
}

export default Agents

const styles = StyleSheet.create({
  agentcontainer: {
    flex: 1,
    backgroundColor: '#faf9f8',
  },
  agentheader: {
    paddingTop: 55,
    paddingBottom: 9,
    paddingHorizontal: 20
  },
  agentbackbtn: {
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  headertxt: {
    fontSize: 30,
    color: '#000',
    fontWeight: 'bold',
    marginBottom: 10
  },
  searchcontainer: {
    marginBottom: 16,
    paddingHorizontal: 23
  },
  searchinput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 9,
    paddingHorizontal: 12,
    paddingVertical: 5,
    backgroundColor: '#fff',
    elevation: 2
  },
  searchicon: {
    marginRight: 5
  },
  agentscardcontainer: {
    paddingBottom: 30,
    paddingHorizontal: 22
  },
  agentsnamecontainers: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 18,
    marginBottom: 15,
    backgroundColor: '#fff'
  },
  agentcardheader: {
    flexDirection: 'row',
    marginBottom: 14
  },
  agentimg: {
    width: 64,
    height: 64,
    borderRadius: 6,
    backgroundColor: '#eee'
  },
  agentinfo: {
    marginLeft: 18,
    flex: 1,
    justifyContent: 'center'
  },
  agentcname: {
    fontSize: 20,
    fontWeight: '500',
    color: 'black',
  },
  agentsname: {
    fontSize: 20,
    fontWeight: '500',
    color: 'black',
    marginBottom: 5
  },
  tag: {
    backgroundColor: '#C6E8D4',
    alignSelf: 'flex-start',
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 4
  },
  tagtxt: {
    fontSize: 10,
    color: '#4B6959'
  },
  agentcard: {
    marginBottom: 15,
    gap: 10
  },
  carditem: {
    flexDirection: 'row',
    gap: 10,
  },
  carditemtxt: {
    fontSize: 13,
    color: '#1b1b1b'
  },
  inquirycontainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 15
  },
  inquirybtn: {
    flex: 1,
    backgroundColor: '#004532',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    height: 40
  },
  inquirybtntxt: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '500'
  },
  btnicon: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    backgroundColor: '#fff',
    borderRadius: 5,
    borderColor: '#ccc',
    height: 40,
    width: 40
  },
  profiletxt: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '500',
    color: '#000'
  }




})
