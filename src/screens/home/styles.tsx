import { StyleSheet } from 'react-native'; 

 
export const styles = StyleSheet.create({ 

  container: { 
    flex: 1, 
  },
  background:{
    paddingHorizontal:24,
    backgroundColor:"#7A4A9E",
    width:"100%",
    height:169,
    alignItems:"flex-start",
    justifyContent:"center",
  },
  item: {
    padding: 20,
    fontSize: 15,
    marginTop: 5,
  },
  titleback:{
    color:  "#F2F2F2",
    fontSize:24,
    fontWeight:700,
  },
  textback:{
    color:  "#F2F2F2",
    fontSize:16,
    fontWeight:400,
  },
  bottom:{
    paddingLeft:24,
    paddingRight:24,
    backgroundColor:"#7A4A9E",
    flex:1,
  },
  form:{
    width:"100%",
    height: 51,
    alignItems:"center",
    justifyContent:"center",
    flexDirection:"row",
    marginTop:-30,
  },
  input:{
    width:310,
    height:51,
    backgroundColor:"#F2F2F2",
    fontSize:16,
    borderTopLeftRadius:5,
    borderBottomLeftRadius:5,

  },
  buttom:{
    width:51,
    height:51,
    backgroundColor:"#31C667",
    alignItems:"center",
    justifyContent:"center",
    borderTopRightRadius:5,
    borderBottomRightRadius:5,
  },
  textbuttom:{
    color:"#FEF7FF",
  },
  emptytextUp:{
    color:"#F2F2F2",
    fontSize:20,
    fontWeight:700,
    lineHeight:24,
    marginTop:34,
  },
  emptytextdown:{
    fontSize:16,
    fontWeight:400,
    lineHeight:19.2,
    textAlign:"center",
    marginTop:270,
    color:"#F2F2F2",
  },
  buttomdelete:{
   backgroundColor :"#E23C44",
   alignItems:"center",
   justifyContent:"center",
  }
  

})
