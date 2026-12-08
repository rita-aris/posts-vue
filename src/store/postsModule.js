export const postsModule = {
  state: () => ({
    posts: [],
    isPostsLoading: false,
    searchQuery: '',
    selectedSort: '',
    sortOptions: [
      {value: 'title', name: 'По названию'},
      {value: 'body', name: 'По описанию'},
    ],
    page: 1,
    limit: 10,
    totalPages: 0,
  }),
  getters: {
    sortedPosts(state) {
      if (state.selectedSort) {
        return [...state.posts].sort((p1, p2) => p1[state.selectedSort].localeCompare(p2[state.selectedSort]));
      }
      return state.posts;
    },
    sortedAndSearchedPosts(state, getters) {
      if (state.searchQuery) {
        return getters.sortedPosts.filter(p => p.title.toLowerCase().includes(state.searchQuery.toLowerCase()));
      }
      return getters.sortedPosts;
    }
  },
  mutations: {
    setPosts(state, posts) {
      state.posts = posts;
    },
    setLoading(state, bool) {
      state.isPostsLoading = bool;
    },
    setPage(state, page) {
      state.page = page;
    },
    setSelectedSort(state, selectedSort) {
      state.selectedSort = selectedSort;
    },
    setTotalPages(state, totalPages) {
      state.totalPages = totalPages;
    },
    setSearchQuery(state, searchQuery) {
      state.searchQuery = searchQuery;
    },
    removePost(state, post) {
      state.posts = state.posts.filter(p => p.id !== post.id);
    }
  },
  actions: {
    async fetchPosts({state, commit}) {
      try {
        commit('setLoading', true);
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?_limit=${state.limit}&_page=${state.page}`);
        commit('setTotalPages', Math.ceil(response.headers.get('X-Total-Count') / state.limit));
        const posts = await response.json();
        commit('setPosts', posts);
      } catch (e) {
        console.error(e);
      } finally {
        commit('setLoading', false);
      }
    },
    async loadMorePosts({state, commit}) {
      try {
        commit('setPage', state.page + 1);
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?_limit=${state.limit}&_page=${state.page}`);
        commit('setTotalPages', Math.ceil(response.headers.get('X-Total-Count') / state.limit));
        const posts = await response.json();
        commit('setPosts', [...state.posts, ...posts])
      } catch (e) {
        console.error(e);
      }
    },
  },
  namespaced: true,
}