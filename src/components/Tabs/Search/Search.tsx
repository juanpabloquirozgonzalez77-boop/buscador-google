import { useState } from 'react'
import './index.css'
import SearchAll from './components/listSearch/SearchAll';
import type {  ResultSearchAll } from './components/listSearch/interface';


export const Search = () => {
    const [ showInputClear, setShowInputClear ] = useState<boolean>(false); 
    const [ inputSearch, setInputSearch ] = useState<string>('');
    const [ resultQuest, setResultQuest ] = useState<ResultSearchAll>(
        {
            organic_results: []
        }
    );
    const [ showQuest, setShowQuest ] = useState<boolean>(false);

    const onChangeInput = ({target} : any) => {
        const { value } = target;
        setInputSearch(value);
        
        if(value.trim() !== '') setShowInputClear(true);
        if(value.trim() === '') {
            setInputSearch('');
            setShowInputClear(false);
        }
    }

    const deleteTextInput = () => {
        setInputSearch('');
        setShowInputClear(false);
    }

    const onSearch = async () => {
        const url = `https://www.searchapi.io/api/v1/search?engine=google&q=${inputSearch}&api_key=SjyQYUGG737NGuFgbuzpAsGa`; 
        try {
            const response : any = await fetch(url);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const json = await response.json();
            const { organic_results } = await json;
            setResultQuest({
                    organic_results
                },
            );
            setShowQuest(true);
        } catch (error : any) {
            console.error(error.message);
            setShowQuest(false);
        }
    };

    return (
        <>
            <div className='search-container'>
                <div className='search-row'>
                    <div className='input-container'>
                        <input 
                            type="text" 
                            placeholder='Buscar en la web' 
                            value={inputSearch}
                            name='search'
                            onChange={(e) => onChangeInput(e)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    onSearch();
                                }
                            }}
                        />
                    </div>
                    <div className='icons-container'>
                        {showInputClear &&
                            <div onClick={deleteTextInput} className='input-icon-clear'>
                                <svg
                                    className="clear-input" 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    width="25" height="25" 
                                    viewBox="0 0 25 25" 
                                    fill="none"
                                    style={{ color: '#667085' }}
                                >
                                    <path 
                                        d="M18.7588 6.91016L6.75879 18.9102M6.75879 6.91016L18.7588 18.9102" 
                                        stroke="currentColor" 
                                        stroke-width="2" 
                                        stroke-linecap="round" 
                                        stroke-linejoin="round">
                                    </path>
                                </svg>  
                            </div>
                        }
                        {showInputClear && 
                            <div className='vertical-divider'></div>
                        }
                        
                        <button className='input-icon' onClick={onSearch}>
                            <img className="light" src="https://external.privacywall.org/neo/images/icons/search-md.svg" width="24" height="24" alt="search" />
                        </button>
                    </div>
                </div>
            </div>
            {showQuest &&
                <SearchAll
                    resultQuest={resultQuest}
                />
            }
            
        </>
    )
}