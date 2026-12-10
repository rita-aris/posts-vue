<template>
  <div>
    <h1>Страница с постами</h1>
    <div class="top-bar">
      <MyInput customClass="input_search" placeholder="Поиск по названию..." :model-value="searchQuery" @update:model-value="setSearchQuery" v-focus />
      <MyButton @click="showModal">Создать пост</MyButton>
      <MySelect :model-value="selectedSort" @update:model-value="setSelectedSort" :options="sortOptions" v-if="sortedAndSearchedPosts.length > 0" />
    </div>
    <MyModal v-model:show="isModalVisible">
      <PostForm @create="createPost" />
    </MyModal>
    <PostsList :posts="sortedAndSearchedPosts" @remove="removePost" v-if="!isPostsLoading" :searchQuery="searchQuery" />
    <MyLoader v-else />
    <div class="observer" v-intersection="loadMorePosts"></div>
  </div>
</template>

<script>
import {mapState, mapGetters, mapActions, mapMutations} from 'vuex'
import PostForm from "@/components/PostForm.vue";
import PostsList from "@/components/PostsList.vue";
export default {
  components: {
    PostForm,
    PostsList
  },
  data() {
    return {
      isModalVisible: false,
    }
  },
  methods: {
    ...mapMutations({
      setPage: 'posts/setPage',
      removePost: 'posts/removePost',
      setSearchQuery: 'posts/setSearchQuery',
      setSelectedSort: 'posts/setSelectedSort',
    }),
    ...mapActions({
      loadMorePosts: 'posts/loadMorePosts',
      fetchPosts: 'posts/fetchPosts',
    }),
    createPost(post) {
      this.posts.push(post);
      this.isModalVisible = false;
    },
    showModal() {
      this.isModalVisible = true;
    },
  },
  mounted() {
    this.fetchPosts();
  },
  computed: {
    ...mapState({
      posts: state => state.posts.posts,
      isPostsLoading: state => state.posts.isPostsLoading,
      searchQuery: state => state.posts.searchQuery,
      selectedSort: state => state.posts.selectedSort,
      sortOptions: state => state.posts.sortOptions,
      page: state => state.posts.page,
      limit: state => state.posts.limit,
      totalPages: state => state.posts.totalPages,
    }),
    ...mapGetters({
      sortedPosts: 'posts/sortedPosts',
      sortedAndSearchedPosts: 'posts/sortedAndSearchedPosts',
    })
  },
}
</script>

<style scoped>
.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
.observer {
  height: 30px;
}
@media screen and (max-width: 480px) {
  .top-bar {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>