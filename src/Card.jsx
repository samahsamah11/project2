import x from './assets/img.jpg'
function Card(props) {
    return(
        <div className='d1'>
            <img src={x} alt="" />
            <p>Name:{props.name}</p>
            <p>Age:{props.age}</p>
            <p>Enrolled:{props.enrolled?'Yes':'No'}</p>
        </div>
    )
}
export default Card
 
