import { ChangeDetectionStrategy, ChangeDetectorRef, Component, effect, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HttpVideoService } from '../../services/http-video-service';
import { MatIconModule } from '@angular/material/icon';
import { MatAnchor } from "@angular/material/button";
import { MatTooltip } from "@angular/material/tooltip";
import { MatRipple } from "@angular/material/core";
import { UserInfo } from '../../services/user-info';
import { VideoComponent } from "../../components/general/video-component/video-component";

export interface VideoContent {
  title: string,
  views: number,
  publishDate: string,
  duration: number,
  verified: boolean,
  creator: string,
  creatorIcon: string,
  video: string,
  description: string,
  likes: number,
  dislikes: number,
  subscribers: number,
}

@Component({
  selector: 'app-watch-video',
  imports: [
    MatIconModule,
    MatAnchor,
    MatTooltip,
    MatRipple,
    VideoComponent,
    RouterLink
],
  templateUrl: './watch-video.html',
  styleUrl: './watch-video.scss',
})
export class WatchVideo {
  constructor (
    private route: ActivatedRoute,
    private router: Router,
    private videoService: HttpVideoService,
    private cdr: ChangeDetectorRef,
    private userInfo: UserInfo,
  ) {
    effect(() => {
      if (userInfo.user() !== null) {
        this.getSubscribedStatus();
        this.getVideoImpression();
      }
    })
  }

  @ViewChild('videosContainer') videosContainer!: ElementRef;

  videoId: number = -1;
  videoInfo!: VideoContent;
  loaded: boolean = false;
  userImpression: string = '';
  userSubscribed: boolean = false;
  videos: {
    id: number,
    title: string,
    thumbnail: string,
    views: number,
    creator: string,
    creatorIcon: string,
    verified: boolean,
    publishDate: string,
    duration: number,
  }[] = [
  ];
  
  ngOnInit() {
    this.getVideoId();
    this.getVideos(8)
  }

  ngAfterViewInit() {
    this.videosContainer.nativeElement.addEventListener('scroll', () => {
      if (this.videosContainer.nativeElement.scrollTop + this.videosContainer.nativeElement.offsetHeight >= this.videosContainer.nativeElement.scrollHeight) {
          this.getVideos(4);
      }
    });
  }

  getVideos(amount: number) {
    this.videoService.getVideos(amount).subscribe((response: any) => {
      this.videos.push(...response.videos);
      this.cdr.detectChanges();
    });
  }

  goToVideo(id: number) {
    this.router.navigate(['/watch/video'], { queryParams: { id: id }});    
  }
  
  getVideoId() {
    this.route.queryParams.subscribe(params => {
      if (!params['id']) {
        this.router.navigate(['/']);
        return;
      };
      this.videoId = params['id'];
      this.getVideoContent();
    });
  };

  getSubscribedStatus() {
    this.videoService.getSubscribedStatus(this.videoId).subscribe((res) => {
      this.userSubscribed = res.subscribed;
      this.cdr.detectChanges();
    });
  }

  getVideoImpression() {
    this.videoService.getVideoImpression(this.videoId).subscribe((res: any) => {
      this.userImpression = res.impression;
      this.cdr.detectChanges();
    })
  }

  toggleVideoLike() {
    this.videoService.toggleVideoLike(this.videoId).subscribe((res: any) => {
      this.userImpression = res.impression;
      this.cdr.detectChanges();
    })
  }

  toggleVideoDislike() {
    this.videoService.toggleVideoDislike(this.videoId).subscribe((res: any) => {
      this.userImpression = res.impression;
      this.cdr.detectChanges();
    })
  }

  toggleChannelSubscription() {
    this.videoService.subscribeToChannel(this.videoInfo.creator).subscribe({
      next: (res) => {
        this.userSubscribed = !this.userSubscribed;
        this.cdr.detectChanges()
      },
      error: (err) => {
        alert('Something went wrong when subscribing to channel');
      }
    })
  }

  getVideoContent() {
    this.videoService.getVideoContent(this.videoId).subscribe({
      next: (res) => {
        this.videoInfo = res.videoContent;
        this.loaded = true;
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        this.router.navigate(['/']);
      }
    });
  }

  /** Returns human readable view count */
  cleanViews(): string {
    const num = this.videoInfo.views;

    if (num < 1000) return num + ' views';
    if (num < 1000000) {
      // Thousands
      const k = (num / 1000).toFixed(1).replace(/\.0$/, ''); // removes .0
      return k + 'k views';
    }
    if (num < 1000000000) {
      // Millions
      const m = (num / 1000000).toFixed(1).replace(/\.0$/, '');
      return m + 'm views';
    }
    // Billions
    const b = (num / 1000000000).toFixed(1).replace(/\.0$/, '');
    return b + 'b views';
  }

  cleanDate(): string {
    let cleanedDate: string = 'Just now';
    const date = new Date(this.videoInfo.publishDate);
    const now = new Date();

    const diffMs = now.getTime() - date.getTime();

    const diffYears = Math.floor(diffMs / (1000 * 60 * 60 * 24 * 365.25));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffMs / (1000 * 60));

    let diffMonths = (now.getFullYear() - date.getFullYear()) * 12;
    diffMonths += now.getMonth() - date.getMonth();
    if (now.getDate() < date.getDate()) diffMonths--;

    if (diffYears >= 1) {
      cleanedDate = diffYears + (diffYears === 1 ? ' year ago' : ' years ago');
    } else if (diffMonths >= 1) {
      cleanedDate = diffMonths + (diffMonths === 1 ? ' month ago' : ' months ago');
    } else if (diffDays >= 1) {
      cleanedDate = diffDays + (diffDays === 1 ? ' day ago' : ' days ago');
    } else if (diffHours >= 1) {
      cleanedDate = diffHours + (diffHours === 1 ? ' hour ago' : ' hours ago');
    } else if (diffMinutes >= 1) {
      cleanedDate = diffMinutes + (diffMinutes === 1 ? ' minute ago' : ' minutes ago');
    }

    return cleanedDate;
  }

  cleanDuration(): string {
    const minutes = Math.floor(this.videoInfo.duration / 60);
    const seconds = Math.round(this.videoInfo.duration % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }

  cleanSubscribers(): string {
    const num = this.videoInfo.subscribers;

    if (num < 1000) return num + ' subscribers';
    if (num < 1000000) {
      // Thousands
      const k = (num / 1000).toFixed(1).replace(/\.0$/, ''); // removes .0
      return k + 'k subscribers';
    }
    if (num < 1000000000) {
      // Millions
      const m = (num / 1000000).toFixed(1).replace(/\.0$/, '');
      return m + 'm subscribers';
    }
    // Billions
    const b = (num / 1000000000).toFixed(1).replace(/\.0$/, '');
    return b + 'b subscribers';
  }

  get creatorFirstLetter() {
    return this.videoInfo.creator.slice(0, 1);
  }

  get likeImage(): string {
    return this.userImpression == 'like' ? 'assets/videos/thumbs_up_filled.png' : 'assets/videos/thumbs_up.png';
  }

  get dislikeImage(): string {
    return this.userImpression == 'dislike' ? 'assets/videos/thumbs_down_filled.png' : 'assets/videos/thumbs_down.png';
  }

  get subscribeButtonType(): ('filled' | 'outlined') {
    return this.userSubscribed ? 'outlined' : 'filled'
  }
}
