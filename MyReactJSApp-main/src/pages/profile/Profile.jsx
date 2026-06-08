/* eslint-disable prettier/prettier */
import React from 'react'
import { CCardHeader, CCard, CCardBody, CCol, CRow } from '@coreui/react'
import { getUser } from '../../auth'

const Profile = () => {
    const user = getUser()

    return (
        <>
            <h2>Welcome {user.firstName}</h2>

            <CCard className="mb-4">
                <CCardHeader>
                    Profile Details
                </CCardHeader>
                <CCardBody>
                    <CRow>
                        <h6>Name : {user?.firstName} {user?.lastName} </h6>
                        <h6>Username : {user?.username} </h6>
                        <h6>Role : {user?.role} </h6>
                        <h6>Email : {user?.email} </h6>
                        <h6>Gender : {user?.gender} </h6>
                        <h6>Phone : {user?.phone}  </h6>
                        <h6>Age : {user?.age}</h6>
                        <h6>DOB : {user?.birthDate} </h6>
                    </CRow>
                </CCardBody>
            </CCard>
        </>
    )
}

export default Profile