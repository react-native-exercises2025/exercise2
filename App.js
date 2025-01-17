import { Pressable, StyleSheet, Text, View, Modal, StatusBar } from 'react-native'
import { useState } from 'react'

export default function App() {
  const [showModal, setShowModal] = useState(false)

  return (
    <View style={styles.container}>
      <StatusBar style='auto' />
      <Pressable onPress={() => setShowModal(true)}>
        <Text>Show modal message</Text>
      </Pressable>
      
      <Modal visible={showModal} onRequestClose={() => setShowModal(false)}>
      <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text>This is modal...</Text>
            <Pressable style={styles.closeButton} onPress={() => setShowModal(false)}>
              <Text style={styles.closeButtonText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    backgroundColor: '#E5E4E2',
    alignItems: 'center',
    width: '100%',
    padding: 32,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 8,
  },
  closeButton: {
    marginTop: 28
  },
  closeButtonText: {
    fontWeight: 'bold',
  }
})
