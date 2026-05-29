import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Banner from '../components/Banner'
import Navbar from '../components/Navbar'
import Row from '../components/Row'
import { getMovies, getMoviesStatus, selectAllMovies, addMovie } from '../slices/movieSlice'
import useFetchData from '../hooks/useFetchData'

const HomePage = () => {
  const dispatch = useDispatch()
  const status = useSelector(getMoviesStatus)
  const movies = useSelector(selectAllMovies)
  const [title, setTitle] = useState('')

  const [data, loading, error] = useFetchData('http://localhost:5000/movies')

  console.log(movies)
  useEffect(() => {
    if(status === "idle"){
      dispatch(getMovies())
    }
  }, []);

  return (
    <div className='page' style={{backgroundColor: "#111", overflow: "hidden"}}>
      <Navbar />
      <Banner />
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Movie title" />
      <button onClick={() => dispatch(addMovie({ title }))}>Add Movie</button>
      {Object.keys(movies).map((category) => (
        <Row key={category} title={category} movies={movies[category]}/>
      ))}
    </div>
  )
}

export default HomePage