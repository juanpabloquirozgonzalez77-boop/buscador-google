import { Link, useNavigate } from 'react-router-dom'
import './index.css'
import { useState } from 'react';
import type { ResultAll } from './Search/interface';

type Props = {
    inputSearch: string;
}

export const Tabs = ({  inputSearch } : Props) => {

    const [activeClass, setActiveClass] = useState<boolean>(false);

    const navigate = useNavigate();


    const goToPage = (path : string) => {
        navigate(path, {
            state: {
                inputSearch
            }
        });
    }

    return (
        <div className='pl-tabs' style={{marginLeft: '10px'}}>
            <div id='tabs'>
                <Link to={'/'}>
                    <div
                        onClick={() => goToPage('/search')}
                        className={!activeClass ? 'active' : ''}
                        style={{
                            borderBottom: '3px solid #1f1f1f',
                            color: '#1f1f1f',
                            display: 'flex',
                            alignItems: 'center',
                            fontSize: '14px',
                            fontStyle: 'normal',
                            fontWeight: '400',
                            gap: '6px',
                            lineHeight: '20px',
                            padding: '6px 10px',
                            userSelect: 'none',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
                            <path d="M12.0875 9.33496H7.08754M8.75421 12.6683H7.08754M13.7542 6.00163H7.08754M17.0875 8.91829V5.83496C17.0875 4.43483 17.0875 3.73476 16.8151 3.19998C16.5754 2.72958 16.1929 2.34713 15.7225 2.10744C15.1877 1.83496 14.4877 1.83496 13.0875 1.83496H7.75421C6.35408 1.83496 5.65401 1.83496 5.11924 2.10744C4.64883 2.34713 4.26638 2.72958 4.0267 3.19998C3.75421 3.73476 3.75421 4.43483 3.75421 5.83496V14.5016C3.75421 15.9018 3.75421 16.6018 4.0267 17.1366C4.26638 17.607 4.64883 17.9895 5.11924 18.2291C5.65401 18.5016 6.35408 18.5016 7.75421 18.5016H10.0042M18.7542 18.5016L17.5042 17.2516M18.3375 15.1683C18.3375 16.7791 17.0317 18.085 15.4209 18.085C13.81 18.085 12.5042 16.7791 12.5042 15.1683C12.5042 13.5575 13.81 12.2516 15.4209 12.2516C17.0317 12.2516 18.3375 13.5575 18.3375 15.1683Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                        </svg>
                        <div>Todos</div>
                    </div>
                </Link>

                <Link to={'/images'}>
                    <div
                        onClick={() => setActiveClass(!activeClass)}
                        className={activeClass ? 'active' : ''}
                        style={{
                            borderBottom: '3px solid #1f1f1f',
                            color: '#1f1f1f',
                            display: 'flex',
                            alignItems: 'center',
                            fontSize: '14px',
                            fontStyle: 'normal',
                            fontWeight: '400',
                            gap: '6px',
                            lineHeight: '20px',
                            padding: '6px 10px',
                            userSelect: 'none',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
                            <path d="M5.42057 16.8353L12.8114 9.44444C13.1415 9.11443 13.3065 8.94942 13.4967 8.88759C13.6641 8.83321 13.8444 8.83321 14.0118 8.88759C14.202 8.94942 14.3671 9.11443 14.6971 9.44444L18.2586 13.006M9.17092 7.25163C9.17092 8.1721 8.42473 8.91829 7.50425 8.91829C6.58378 8.91829 5.83759 8.1721 5.83759 7.25163C5.83759 6.33115 6.58378 5.58496 7.50425 5.58496C8.42473 5.58496 9.17092 6.33115 9.17092 7.25163ZM18.7543 10.1683C18.7543 14.7707 15.0233 18.5016 10.4209 18.5016C5.81855 18.5016 2.08759 14.7707 2.08759 10.1683C2.08759 5.56592 5.81855 1.83496 10.4209 1.83496C15.0233 1.83496 18.7543 5.56592 18.7543 10.1683Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                        </svg>
                        <div>Imágenes</div>
                    </div>
                </Link>
            </div>
        </div>
    )
}