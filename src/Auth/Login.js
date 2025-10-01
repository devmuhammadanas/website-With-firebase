import { Button, Card, Col, Form, Input, message, Row } from 'antd'
import FormItem from 'antd/es/form/FormItem'
import { useState } from 'react'
import { auth, fireStore } from '../config/firbaseConfig'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { useAuthContext } from '../Context/Index'
import { doc, setDoc } from 'firebase/firestore'


const initialvalue = { email: '', password: '' }

const Login = () => {

    const {setState} = useAuthContext()
    
    const [inputValue, setInputValue] = useState({ ...initialvalue })
    const [isLoading, setIsLoading] = useState(false)

    const getvalue = (e) => { setInputValue((s) => ({ ...s, [e.target.name]: e.target.value })) }

    console.log('inputValue', inputValue)

    const handleSubmit = (e) => {
        e.preventDefault()

        let { email, password } = inputValue


        email = email.trim()
        password = password.trim()

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) { return message.error('Add your email') }
        if (password.length < 6) { return message.error('6 chart must be in your title') }


        setIsLoading(true)

        signInWithEmailAndPassword(auth, email, password)
            .then(async (userCredential) => {
                // Signed in 
                const user = userCredential.user;
                setIsLoading(false)
                setState({isAuth: true, user: {uid: user.uid}})
                try {
                    await setDoc(doc(fireStore, "users", user.uid), {status: 'Login User'} , {merge: true})
                    message.success('You are SuccessFully Login')
                    
                } catch (e) {
                    console.error("Error adding document: ", e);
                    message.error('invalid User')
                    }


            })
            .catch((error) => {
                console.error(error)
                message.error('Invalid User')
            });

            setInputValue(initialvalue)


    }

    return (
        <main className='bg-primary'>
            <div className="container inputFrom">
                <Card className='fromCard'>
                    <h1 className='text-primary text-center'>Login</h1>
                    <Form layout='vertical'>
                        <Row>
                            <Col span={24}>
                                <FormItem required label='Email'>
                                    <Input type='email' placeholder='Enter your Email' name='email' value={inputValue.email} onChange={getvalue} />
                                </FormItem>
                            </Col>
                        </Row>
                        <Row>
                            <Col span={24}>
                                <FormItem required label='Password'>
                                    <Input.Password type='Password' placeholder='Enter your Password' name='password' value={inputValue.password} onChange={getvalue} />
                                </FormItem>
                            </Col>
                        </Row>

                        <Row>
                            <Col span={24}>
                                <Button onClick={handleSubmit} type='primary' loading={isLoading} block>Login</Button>

                            </Col>
                        </Row>

                    </Form>
                </Card>
            </div>
        </main>
    )
}

export default Login