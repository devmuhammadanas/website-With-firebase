import { Button, Spin } from 'antd'
import React, { useCallback, useEffect, useState } from 'react'
import { useAuthContext } from '../../../Context/Index'
import { fireStore } from '../../../config/firbaseConfig'
import { collection, getDocs, query, where } from 'firebase/firestore'

const Team = () => {

  const { user } = useAuthContext()
  const [teamMembars, setTeamMembars] = useState([])
  const [isloading, setIsloading] = useState(false)


  const getData = useCallback(async () => {

    if (user.uid) {

      const q = query(collection(fireStore, "teamData"), where("uid", "==", user.uid));
      setIsloading(true)

      let array = []
      const querySnapshot = await getDocs(q);
      setIsloading(false)
      querySnapshot.forEach((doc) => {
        // doc.data() is never undefined for query doc snapshots
        console.log(doc.id, " => ", doc.data());
        array.push(doc.data())
        console.log(array)
      });

      setTeamMembars(array)
    }


  }, [])

  console.log(teamMembars)

  useEffect(() => { getData() }, [getData])

  return (
    <>
      <div className='container-fluid teamPage'>
        <h1 className='text'>About <span><b>us</b></span></h1>
      </div>
      <div className='main_box mt-5'>
        <div id="about">
          <div className="container">
            <div className="row">
              <div className="col mt-5">
                <h3>About us</h3>
                <hr />
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                  labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat. Excepteur sint occaecat cupidatat non
                  proident, sunt in culpa qui officia deserunt mollit anim id est laborum consectetur
                  adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                  ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                  consequat</p>
              </div>
            </div>

            <div className="row my-5 ">
              <div className="col-12 col-md-6 col-lg-3 mb-4">
                <img className="img-fluid w-100" src="https://www.w3schools.com/w3images/team2.jpg" alt="" />
                <h4 className="pt-3">John Doe</h4>
                <p className="text-secondary pt-3">CEO & Founder</p>
                <p>Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum.</p>
                <Button block color='primary' variant='solid'>Contact</Button >
              </div>

              <div className="col-12 col-md-6 col-lg-3 mb-4">
                <img className="img-fluid w-100" src="https://www.w3schools.com/w3images/team1.jpg" alt="" />
                <h4 className="pt-3">John Doe</h4>
                <p className="text-secondary pt-3">Architect</p>
                <p>Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum.</p>
                <Button block color='primary' variant='solid'>Contact</Button >
              </div>

              <div className="col-12 col-md-6 col-lg-3 mb-4">
                <img className="img-fluid w-100" src="https://www.w3schools.com/w3images/team3.jpg" alt="" />
                <h4 className="pt-3">John Doe</h4>
                <p className="text-secondary pt-3">Architect</p>
                <p>Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum.</p>
                <Button block color='primary' variant='solid'>Contact</Button >
              </div>

              <div className="col-12 col-md-6 col-lg-3 mb-4">
                <img className="img-fluid w-100" src="https://www.w3schools.com/w3images/team4.jpg" alt="" />
                <h4 className="pt-3">John Doe</h4>
                <p className="text-secondary pt-3">Architect</p>
                <p>Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum.</p>
                <Button block color='primary' variant='solid'>Contact</Button >
              </div>

              {isloading ? <Spin spinning={true} tip="Loading...">
                <div style={{ padding: 50 }}>
                  <p>Content is loading</p>
                </div>
              </Spin> : teamMembars.map((e, i) => {
                  return (
                    <div className="col-12 col-md-6 col-lg-3 mb-4" key={i}>
                      <img className="img-fluid w-100" src={e.image} alt="" />
                      <h4 className="pt-3">{e.title}</h4>
                      <p className="text-secondary pt-3">{e.position}</p>
                      <p>{e.description}</p>
                      <Button block color='primary' variant='solid'>Contact</Button >
                    </div>
                  )
                })
              }

            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Team