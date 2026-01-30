const UserStatus = ({status = false}) => {
    return (
        <>  {online ?
                 <span className="btn border-success text-success">
                    Online

                </span>

                :
                 <span className="btn border-success text-success">
                    offline

                </span>

            }

      
        </>
    )
}
export default UserStatus