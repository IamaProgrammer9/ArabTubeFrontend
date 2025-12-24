import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';
import { RecommendationCategories } from "../../components/home/recommendation-categories/recommendation-categories";
import { MiniSidebar } from "../../components/general/mini-sidebar/mini-sidebar";
import { VideoComponent } from "../../components/general/video-component/video-component";
import { HttpClient } from '@angular/common/http';
import { HttpVideoService } from '../../services/http-video-service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RecommendationCategories, MiniSidebar, VideoComponent, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  constructor (
    private videoService: HttpVideoService,
    private cdr: ChangeDetectorRef,
    private router: Router,
  ) {}

  @ViewChild('videoContainer') videoContainer!: ElementRef;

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
    this.getVideos(16);
  }

  ngAfterViewInit() {
    this.videoContainer.nativeElement.addEventListener('scroll', () => {
      if (this.videoContainer.nativeElement.scrollTop + this.videoContainer.nativeElement.offsetHeight + 100 >= this.videoContainer.nativeElement.scrollHeight) {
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
}
