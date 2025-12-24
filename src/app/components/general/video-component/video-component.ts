import { Component, Input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { apiUrl } from '../../../services/apiUrl';

@Component({
  selector: 'app-video-component',
  imports: [
    MatIconModule,
  ],
  templateUrl: './video-component.html',
  styleUrl: './video-component.scss',
})
export class VideoComponent {
  @Input() title: string = 'An error happened while loading the video!';
  @Input() thumbnail: string = '';
  @Input() creator: string = 'Erorr';
  @Input() verified: boolean = false;
  @Input() creatorIcon!: string;
  @Input() views!: number;
  @Input() duration!: number;
  @Input() publishDate: string = '';
  cleanedViews: string = '';
  cleanedDate: string = '';
  cleanedDuration: string = '';

  // Lifecycles
  ngOnInit() {
    this.cleanTitle();
    // console.log(this.creator, this.verified, this.duration)
    this.cleanedViews = this.cleanViews();
    this.cleanedDate = this.cleanDate();
    this.cleanedDuration = this.cleanDuration();
    console.log(this.publishDate)
  }

  // Functions
  /** Cuts title if it's longer than max limit (60 chars) */
  cleanTitle() {
    if (this.title.length > 60) {
      this.title = this.title.slice(0, 60) + "..";
    }
  }
  
  /** Returns human readable view count */
  cleanViews(): string {
    const num = this.views;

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

  /** Returns human readable date */
  cleanDate(): string {
    let cleanedDate: string = 'Just now';
    const date = new Date(this.publishDate);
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
    const minutes = Math.floor(this.duration / 60);
    const seconds = Math.round(this.duration % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }

  get creatorFirstLetter(): string {
    if (this.creator) {
      return this.creator.charAt(0).toUpperCase();
    }
    return '';
  }

  get thumbnailImage() {
    return `${apiUrl}${this.thumbnail}`;
  }
}
