import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from '../dto/create-post.dto';
import { UpdatePostDto } from '../dto/update-post.dto';
import { UsersService } from '../../users/providers/users/users.service';

/**
 * Service for post CRUD operations
 */
@Injectable()
export class PostsService {
    /** Constructor */
  constructor(private readonly usersService: UsersService) {}

    /**
   * Get all posts by user ID
   * @param userId User ID
   */
  findAllPostsByUserId(userId: number) {
    const user = this.usersService.findOne(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return `Posts of user ${userId}`;
  }

    /**
   * Create new post
   * @param createPostDto Post data
   */
  create(createPostDto: CreatePostDto) {
    return 'This action adds a new post';
  }

    /**
   * Get all posts
   */
  findAll() {
    return `This action returns all posts`;
  }

    /**
   * Get post by ID
   * @param id Post ID
   */
  findOne(id: number) {
    return `This action returns a #${id} post`;
  }

    /**
   * Update post
   * @param id Post ID
   * @param updatePostDto Updated post data
   */
  update(id: number, updatePostDto: UpdatePostDto) {
    return `This action updates a #${id} post`;
  }

    /**
   * Delete post
   * @param id Post ID
   */
  remove(id: number) {
    return `This action removes a #${id} post`;
  }

}
