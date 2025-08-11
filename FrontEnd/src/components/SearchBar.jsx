import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { setfilteredUsers } from "../store/slice/user/user.slice";

const SearchBar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const { otherUsers } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    const query = searchQuery.trim().toLowerCase();

    if (query === "") {
      dispatch(setfilteredUsers(otherUsers));
    } else {
      const filtered = otherUsers?.filter((user) => {
        const name = user.fullName?.toLowerCase() || "";
        const username = user.username?.toLowerCase() || "";
        return name.includes(query) || username.includes(query);
      });
      dispatch(setfilteredUsers(filtered));
    }
  }, [searchQuery, otherUsers, dispatch]);

  return (
    <StyledWrapper>
      <form>
        <label htmlFor="search" className="search-label">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="search-icon">
            <g>
              <path d="M21.53 20.47l-3.66-3.66C19.195 15.24 20 13.214 20 11c0-4.97-4.03-9-9-9s-9 4.03-9 9 4.03 9 9 9c2.215 0 4.24-.804 5.808-2.13l3.66 3.66c.147.146.34.22.53.22s.385-.073.53-.22c.295-.293.295-.767.002-1.06zM3.5 11c0-4.135 3.365-7.5 7.5-7.5s7.5 3.365 7.5 7.5-3.365 7.5-7.5 7.5-7.5-3.365-7.5-7.5z" />
            </g>
          </svg>
          <input
            type="text"
            placeholder="Search"
            id="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
            autoComplete="off"
          />
        </label>
      </form>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .search-label {
    display: flex;
    align-items: center;
    background-color: #283542;
    padding: 0.6rem 1rem;
    border-radius: 30px;
    width: 100%;
    max-width: 300px;
  }

  .search-icon {
    width: 18px;
    fill: #949faa;
    margin-right: 0.6rem;
  }

  .search-input {
    border: none;
    outline: none;
    background: transparent;
    color: white;
    font-size: 1rem;
    width: 100%;
  }

  .search-input::placeholder {
    color: #949faa;
  }
`;

export default SearchBar;
