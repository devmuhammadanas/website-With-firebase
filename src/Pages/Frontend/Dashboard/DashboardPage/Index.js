import React, { useState } from 'react'
import { CheckOutlined, CloseCircleOutlined, ContactsOutlined, DeleteOutlined, FileTextOutlined, HistoryOutlined, HomeOutlined, LogoutOutlined, PlusOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import { Breadcrumb, Button, Layout, Menu, theme, Space, Flex, message, Col, Row } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import AddBlogPosts from '../AddBlogPosts/Index';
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


const DashboardPage = () => {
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
          <div className='d-flex justify-content-center align-items-center'
            style={{
              padding: 24,
              minHeight: 360,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <Title className='text-primary'><b>Add & Remove </b></Title>
          </div>
        </Content>
        <Footer style={{ textAlign: 'center' }}>
          ©{new Date().getFullYear()} Created by DevMuhammadAnas...
        </Footer>
      </Layout>
    </Layout>
  )
}

export default DashboardPage