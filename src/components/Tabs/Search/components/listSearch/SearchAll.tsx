import './index.css'
import type { OrganicResults, ResultSearchAll } from './interface';

type Props = {
    resultQuest: ResultSearchAll
}
const SearchAll = ({ resultQuest } : Props) => {
    
    return (
        <div style={{display: 'flex', flexDirection: 'column', marginBottom: '30px'}}>
            {resultQuest.organic_results.map(result => (
                    <div 
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            width: '550px'
                        }}
                    >
                        <a href={result.link}>
                            <div 
                                style={{
                                    display: 'flex', 
                                    justifyContent: 'flex-start',
                                    alignItems: 'center',
                                    marginTop: '30px'
                                }}
                            >
                                <img src={result.favicon} width="30" height='30' alt="imgPage" />
                                <p 
                                    style={{
                                        color: '#4D617B', 
                                        fontSize: '12px',
                                        marginLeft: '8px'
                                    }}
                                >
                                    {result.link}
                                </p>
                            </div>
                        </a>

                        <a className='resultLink' style={{marginLeft: '8px'}} href={result.link}>
                            <div className="result_title">{result.title}</div>
                            <div className='result_description'>{result.snippet}</div>
                        </a>
                    </div>
                ))
            }
        </div>
    )
}

export default SearchAll;