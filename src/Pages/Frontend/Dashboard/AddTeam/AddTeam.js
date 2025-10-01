import React, { useState } from 'react'
import { CheckOutlined, CloseCircleOutlined, ContactsOutlined, DeleteOutlined, FileTextOutlined, HistoryOutlined, HomeOutlined, LogoutOutlined, PlusOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import { Breadcrumb, Button, Layout, Menu, theme, Space, Flex, message, Col, Row, Form, Input } from 'antd';
import { useNavigate } from 'react-router-dom';
import FormItem from 'antd/es/form/FormItem';
import TextArea from 'antd/es/input/TextArea';
import { doc, setDoc } from 'firebase/firestore';
import { fireStore } from '../../../../config/firbaseConfig';
import { useAuthContext } from '../../../../Context/Index';
import Title from 'antd/es/typography/Title';

const { Header, Content, Footer, Sider } = Layout;
function getItem(label, key, icon, children) {

  return {
    key,
    icon,
    children,
    label,
  };
}

const initialTeamData = { title: '', position: '', description: '' }


const AddTeam = () => {
  // const items = [
  //   getItem('Dashboard', '1', <FileTextOutlined onClick={() => navigate('/dashboard/dashboardPage')} />),
  //   getItem('Home', 'sub1', <HomeOutlined onClick={() => navigate('/')} />, [
  //     getItem('Tom', '3',),
  //     getItem('Bill', '4'),
  //     getItem('Alex', '5'),
  //   ]),
  //   getItem('Add Team', '2', <PlusOutlined onClick={() => navigate('/dashboard/addTeam')} />),
  //   getItem('Add Projects', '2', <PlusOutlined onClick={() => navigate('/dashboard/addProjects')} />),
  //   getItem('Add BlogPosts', '2', <PlusOutlined onClick={() => navigate('/dashboard/addBlogPosts')} />),
  //   getItem('About', 'sub2', <QuestionCircleOutlined onClick={() => navigate('/about')} />,),
  //   getItem('Contact', '9', <ContactsOutlined onClick={() => navigate('/contact')} />),
  //   getItem('Blog', '9', <ContactsOutlined onClick={() => navigate('/blog')} />),
  // ];


  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const navigate = useNavigate()

  const {user} = useAuthContext()

  const [imageFile, setImageFile] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setImageFile(reader.result); // Full Base64 string with data prefix
      };

      reader.readAsDataURL(file); // Converts image to Base64
    } else {
      alert("Please upload an image file.");
    }
  };


  const [teamData, setTeamData] = useState({ ...initialTeamData })
  const getValue = (e) => setTeamData((s) => ({ ...s, [e.target.name]: e.target.value }))
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    const { title, position, description } = teamData

    if (!imageFile) return message.error('Please add your image')
    if (!title) return message.error('Please add your Title')
    if (!position) return message.error('Please add your Position')
    if (!description) return message.error('Please add your Description')

    const submitData = {title, position, description, image: imageFile, time: new Date().toDateString(), id: Math.random().toString(36), uid: user.uid}

    setIsLoading(true)
    try {
      await setDoc(doc(fireStore, "teamData", submitData.id), submitData)
      message.success('Your Team Member Has been SuccessFully add')
      setIsLoading(false)
      // console.log("Document written with ID: ", docRef.id);
    } catch (e) {
      console.error("Error adding document: ", e);
      message.error('Please Retry')
    }

    setTeamData(initialTeamData)


  }


  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* <Sider collapsible collapsed={collapsed} onCollapse={value => setCollapsed(value)}>
        <div className="demo-logo-vertical" />
        <Menu theme="dark" defaultSelectedKeys={['1']} mode="inline" items={items} />
      </Sider> */}

      <Sider onCollapse={value => setCollapsed(value)}>
        <div className="demo-logo-vertical" />
        {/* <Menu theme="dark" defaultSelectedKeys={['1']} mode="inline" items={items} /> */}
        {/* <Menu theme="dark" defaultSelectedKeys={['1']} mode="inline"> */}

        <div onClick={() => navigate('/dashboard/dashboardPage')} className='px-3 bg-primary rounded' >
          <FileTextOutlined className='text-white' />
          <Button style={{ color: 'white', backgroundColor: 'transparent', border: 'none' }} className='py-4'>
            Dashboard
          </Button>
        </div>

        <div onClick={() => navigate('/')} className='px-3 bg-primary rounded mt-1' >
          <HomeOutlined className='text-white' />
          <Button style={{ color: 'white', backgroundColor: 'transparent', border: 'none' }} className='py-4'>
            Home
          </Button>
        </div>

        <div onClick={() => navigate('/dashboard/addTeam')} className='px-3 bg-primary rounded mt-1' >
          <PlusOutlined className='text-white' />
          <Button style={{ color: 'white', backgroundColor: 'transparent', border: 'none' }} className='py-4'> Add Team</Button>
        </div>

        <div onClick={() => navigate('/dashboard/addProjects')} className='px-3 bg-primary rounded mt-1' >
          <PlusOutlined className='text-white' />
          <Button style={{ color: 'white', backgroundColor: 'transparent', border: 'none' }} className='py-4'> Add Project</Button>
        </div>

        <div onClick={() => navigate('/dashboard/addBlogPosts')} className='px-3 bg-primary rounded mt-1' >
          <PlusOutlined className='text-white' />
          <Button style={{ color: 'white', backgroundColor: 'transparent', border: 'none' }} className='py-4'> Add Blogs</Button>
        </div>

        <div onClick={() => navigate('/about')} className='px-3 bg-primary rounded mt-1' >
          <QuestionCircleOutlined className='text-white' />
          <Button style={{ color: 'white', backgroundColor: 'transparent', border: 'none' }} className='py-4'> About</Button>
        </div>

        <div onClick={() => navigate('/contact')} className='px-3 bg-primary rounded mt-1' >
          <ContactsOutlined className='text-white' />
          <Button style={{ color: 'white', backgroundColor: 'transparent', border: 'none' }} className='py-4'> Contact</Button>
        </div>

        <div onClick={() => navigate('/blog')} className='px-3 bg-primary rounded mt-1' >
          <ContactsOutlined className='text-white' />
          <Button style={{ color: 'white', backgroundColor: 'transparent', border: 'none' }} className='py-4'> Blog</Button>
        </div>


        {/* </Menu> */}
      </Sider>
      <Layout>

        <Header style={{ padding: 0, background: colorBgContainer }} >
          <div className="container">
            <Flex justify={"end"}>
              <Space>
                <Button color='primary' variant='solid' onClick={() => navigate("/")}><HomeOutlined /> Home</Button>
                <Button color='danger' variant='solid'><LogoutOutlined />Logout</Button>
              </Space>
            </Flex>
          </div>
        </Header>

        <Content style={{ margin: '0 16px' }}>
          <Breadcrumb style={{ margin: '16px 0' }} items={[{ title: 'User' }, { title: 'Dashboard' }]} />
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <div className="container overflow-auto" style={{maxHeight:'400px'}}>
              <Title className='text-center text-primary'><b>Add your team Member</b></Title>
              <Form layout='vertical'>
                <Row>
                  <Col>
                    <FormItem required label='Add Your Featured Image'>
                      <Input maxLength={20} type='file' name='image' placeholder='Add your Title' onChange={handleImageChange} />
                    </FormItem>
                  </Col>
                </Row>
                <Row className='m-0'>
                  <Col span={24}>
                    <FormItem required label='Title'>
                      <Input type='text' name='title' placeholder='Add your Title' value={teamData.title} onChange={getValue} />
                    </FormItem>
                  </Col>
                </Row>
                <Row>
                  <Col span={24}>
                    <FormItem required label='Position'>
                      <Input type='text' name='position' placeholder='Add your Position' value={teamData.position} onChange={getValue} />
                    </FormItem>
                  </Col>
                </Row>
                <Row>
                  <Col span={24}>
                    <FormItem required label='Description'>
                      <TextArea rows={3} name='description' placeholder='Add your Description' value={teamData.description} onChange={getValue} />
                    </FormItem>
                  </Col>
                </Row>
                <Row>
                  <Col span={24}>
                    <Button loading={isLoading} onClick={handleSubmit} color='primary' variant='solid' block>Submit</Button>
                  </Col>
                </Row>
              </Form>
            </div>
          </div>
        </Content>
        <Footer style={{ textAlign: 'center' }}>
          ©{new Date().getFullYear()} Created by DevMuhammadAnas...
        </Footer>
      </Layout>
    </Layout>
  )
}

export default AddTeam