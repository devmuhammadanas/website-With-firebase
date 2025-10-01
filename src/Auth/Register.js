import { Button, Card, Col, Form, Input, message, Row } from 'antd'
import FormItem from 'antd/es/form/FormItem'
import Title from 'antd/es/typography/Title'
import { useState } from 'react'
import { auth, fireStore } from '../config/firbaseConfig'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { useAuthContext } from '../Context/Index'
import { doc, setDoc } from 'firebase/firestore'

const initialvalue = { fullName: '', email: '', password: '', confirmPassword: '' }

const Register = () => {

  const { setState } = useAuthContext()

  const [inputValue, setInputValue] = useState({ ...initialvalue })
  const [isLoading, setIsLoading] = useState(false)

  const getvalue = (e) => { setInputValue((s) => ({ ...s, [e.target.name]: e.target.value })) }

  console.log('inputValue', inputValue)

  const handleSubmit = (e) => {
    e.preventDefault()

    let { fullName, email, password, confirmPassword } = inputValue


    fullName = fullName.trim()
    email = email.trim()
    password = password.trim()
    confirmPassword = confirmPassword.trim()

    console.log('fullName', fullName)
    console.log('email', email)
    console.log('password', password)
    console.log('confirmPassword', confirmPassword)

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!fullName) { return message.error('Add your FullName') }
    if (!emailRegex.test(email)) { return message.error('Add your email') }
    if (password.length < 6) { return message.error('6 chart must be in your title') }
    if (confirmPassword !== password) { return message.error("Password must be at least 6 characters") }


    const uid = Math.random().toString(36)
    const userData = { fullName, email, password, confirmPassword, time: new Date().toDateString(), id: uid, }


    setIsLoading(true)

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed up 
        const user = userCredential.user;
        createDocument({ ...userData, uid: user.uid })
        message.success('You Are SuccessFully Login')
        setState({ isAuth: true, user: {email , uid : user.uid} })
      })
      .catch((error) => {
        console.error('error', error)
        message.error('Your Are Already Register')
        // ..
      });

    setInputValue(initialvalue)

  }

  const createDocument = async (userData) => {

    console.log('userData', userData)

    const user = {...userData , status: 'User Register'}

    try {
      await setDoc(doc(fireStore, "users", user.uid), user)
      // console.log("Document written with ID: ", docRef.id);
    } catch (e) {
      console.error("Error adding document: ", e);
    }

    // setInterval(() => {
    //   setIsLoading(false)

    // }, 1000);

  }


  return (
    <main className='bg-primary'>
      <div className="container inputFrom">
        <Card className='fromCard'>
          <Title className='text-primary text-center'>Register</Title>
          <Form layout='vertical'>
            <Row>
              <Col span={24}>
                <FormItem required label='Full Name'>
                  <Input name='fullName' type='text' placeholder='Enter your Name' value={inputValue.fullName} onChange={getvalue} />
                </FormItem>
              </Col>
            </Row>
            <Row>
              <Col span={24}>
                <FormItem required label='Email'>
                  <Input name='email' type='email' placeholder='Enter your Email' value={inputValue.email} onChange={getvalue} />
                </FormItem>
              </Col>
            </Row>
            <Row>
              <Col span={24}>
                <FormItem required label='Password'>
                  <Input.Password name='password' type='Password' placeholder='Enter your Password' value={inputValue.password} onChange={getvalue} />
                </FormItem>
              </Col>
            </Row>
            <Row>
              <Col span={24}>
                <Form.Item label='Confirm Password' required>
                  <Input.Password name='confirmPassword' type='password' placeholder='Type Your Password Again' value={inputValue.confirmPassword} onChange={getvalue} />
                </Form.Item>
              </Col>
            </Row>
            <Row>
              <Col span={24}>
                <Button onClick={handleSubmit} type='primary' loading={isLoading} block>Register</Button>
              </Col>
            </Row>

          </Form>
        </Card>
      </div>
    </main>
  )
}

export default Register