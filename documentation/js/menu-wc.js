'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">nestjs-intro documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search"><input type="text" placeholder="Type to search"></div>` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                        <li class="link">
                            <a href="overview.html" data-type="chapter-link">
                                <span class="icon ion-ios-keypad"></span>Overview
                            </a>
                        </li>
                        <li class="link">
                            <a href="index.html" data-type="chapter-link">
                                <span class="icon ion-ios-paper"></span>README
                            </a>
                        </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>
                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/AppModule.html" data-type="entity-link" >AppModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AppModule-c007677267acebc2238668487dd22667fa02fd01caba4ba4f16b65d5c2308fee13626e55e8bae84ab83fa5c57b368bf19c87f0063fd86419bbcb395ed0471f5f"' : 'data-bs-target="#xs-controllers-links-module-AppModule-c007677267acebc2238668487dd22667fa02fd01caba4ba4f16b65d5c2308fee13626e55e8bae84ab83fa5c57b368bf19c87f0063fd86419bbcb395ed0471f5f"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AppModule-c007677267acebc2238668487dd22667fa02fd01caba4ba4f16b65d5c2308fee13626e55e8bae84ab83fa5c57b368bf19c87f0063fd86419bbcb395ed0471f5f"' :
                                            'id="xs-controllers-links-module-AppModule-c007677267acebc2238668487dd22667fa02fd01caba4ba4f16b65d5c2308fee13626e55e8bae84ab83fa5c57b368bf19c87f0063fd86419bbcb395ed0471f5f"' }>
                                            <li class="link">
                                                <a href="controllers/AppController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AppModule-c007677267acebc2238668487dd22667fa02fd01caba4ba4f16b65d5c2308fee13626e55e8bae84ab83fa5c57b368bf19c87f0063fd86419bbcb395ed0471f5f"' : 'data-bs-target="#xs-injectables-links-module-AppModule-c007677267acebc2238668487dd22667fa02fd01caba4ba4f16b65d5c2308fee13626e55e8bae84ab83fa5c57b368bf19c87f0063fd86419bbcb395ed0471f5f"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AppModule-c007677267acebc2238668487dd22667fa02fd01caba4ba4f16b65d5c2308fee13626e55e8bae84ab83fa5c57b368bf19c87f0063fd86419bbcb395ed0471f5f"' :
                                        'id="xs-injectables-links-module-AppModule-c007677267acebc2238668487dd22667fa02fd01caba4ba4f16b65d5c2308fee13626e55e8bae84ab83fa5c57b368bf19c87f0063fd86419bbcb395ed0471f5f"' }>
                                        <li class="link">
                                            <a href="injectables/AppService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/AuthModule.html" data-type="entity-link" >AuthModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AuthModule-0a3c6af53b19e02a74f44dda4a3fbd312b24edb07b3ea487a38bc1df24d232a2b57e7405b4ccf0a661d756d87fe2a7a8335811eb1ba2ec66103055a908242639"' : 'data-bs-target="#xs-controllers-links-module-AuthModule-0a3c6af53b19e02a74f44dda4a3fbd312b24edb07b3ea487a38bc1df24d232a2b57e7405b4ccf0a661d756d87fe2a7a8335811eb1ba2ec66103055a908242639"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AuthModule-0a3c6af53b19e02a74f44dda4a3fbd312b24edb07b3ea487a38bc1df24d232a2b57e7405b4ccf0a661d756d87fe2a7a8335811eb1ba2ec66103055a908242639"' :
                                            'id="xs-controllers-links-module-AuthModule-0a3c6af53b19e02a74f44dda4a3fbd312b24edb07b3ea487a38bc1df24d232a2b57e7405b4ccf0a661d756d87fe2a7a8335811eb1ba2ec66103055a908242639"' }>
                                            <li class="link">
                                                <a href="controllers/AuthController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AuthModule-0a3c6af53b19e02a74f44dda4a3fbd312b24edb07b3ea487a38bc1df24d232a2b57e7405b4ccf0a661d756d87fe2a7a8335811eb1ba2ec66103055a908242639"' : 'data-bs-target="#xs-injectables-links-module-AuthModule-0a3c6af53b19e02a74f44dda4a3fbd312b24edb07b3ea487a38bc1df24d232a2b57e7405b4ccf0a661d756d87fe2a7a8335811eb1ba2ec66103055a908242639"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AuthModule-0a3c6af53b19e02a74f44dda4a3fbd312b24edb07b3ea487a38bc1df24d232a2b57e7405b4ccf0a661d756d87fe2a7a8335811eb1ba2ec66103055a908242639"' :
                                        'id="xs-injectables-links-module-AuthModule-0a3c6af53b19e02a74f44dda4a3fbd312b24edb07b3ea487a38bc1df24d232a2b57e7405b4ccf0a661d756d87fe2a7a8335811eb1ba2ec66103055a908242639"' }>
                                        <li class="link">
                                            <a href="injectables/AuthService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/PostsModule.html" data-type="entity-link" >PostsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-PostsModule-68bfbba1e39597580cf25850316477642ebb7a9514fa071e85e8970277e0e7b69be8247fd91612c836a34e84da8218b52546bb666594ed421e33a9001d6b5e35"' : 'data-bs-target="#xs-controllers-links-module-PostsModule-68bfbba1e39597580cf25850316477642ebb7a9514fa071e85e8970277e0e7b69be8247fd91612c836a34e84da8218b52546bb666594ed421e33a9001d6b5e35"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-PostsModule-68bfbba1e39597580cf25850316477642ebb7a9514fa071e85e8970277e0e7b69be8247fd91612c836a34e84da8218b52546bb666594ed421e33a9001d6b5e35"' :
                                            'id="xs-controllers-links-module-PostsModule-68bfbba1e39597580cf25850316477642ebb7a9514fa071e85e8970277e0e7b69be8247fd91612c836a34e84da8218b52546bb666594ed421e33a9001d6b5e35"' }>
                                            <li class="link">
                                                <a href="controllers/PostsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PostsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-PostsModule-68bfbba1e39597580cf25850316477642ebb7a9514fa071e85e8970277e0e7b69be8247fd91612c836a34e84da8218b52546bb666594ed421e33a9001d6b5e35"' : 'data-bs-target="#xs-injectables-links-module-PostsModule-68bfbba1e39597580cf25850316477642ebb7a9514fa071e85e8970277e0e7b69be8247fd91612c836a34e84da8218b52546bb666594ed421e33a9001d6b5e35"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-PostsModule-68bfbba1e39597580cf25850316477642ebb7a9514fa071e85e8970277e0e7b69be8247fd91612c836a34e84da8218b52546bb666594ed421e33a9001d6b5e35"' :
                                        'id="xs-injectables-links-module-PostsModule-68bfbba1e39597580cf25850316477642ebb7a9514fa071e85e8970277e0e7b69be8247fd91612c836a34e84da8218b52546bb666594ed421e33a9001d6b5e35"' }>
                                        <li class="link">
                                            <a href="injectables/PostsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PostsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/UsersModule.html" data-type="entity-link" >UsersModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-UsersModule-1937c5fe718f680bf589be1e11003bb8ef0276e2f4d30386e434e2bc71452de26d95637fd1d08a973bc56800deee5b9351f98ff5df1168b4d3f27bbdcb792a9e"' : 'data-bs-target="#xs-controllers-links-module-UsersModule-1937c5fe718f680bf589be1e11003bb8ef0276e2f4d30386e434e2bc71452de26d95637fd1d08a973bc56800deee5b9351f98ff5df1168b4d3f27bbdcb792a9e"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-UsersModule-1937c5fe718f680bf589be1e11003bb8ef0276e2f4d30386e434e2bc71452de26d95637fd1d08a973bc56800deee5b9351f98ff5df1168b4d3f27bbdcb792a9e"' :
                                            'id="xs-controllers-links-module-UsersModule-1937c5fe718f680bf589be1e11003bb8ef0276e2f4d30386e434e2bc71452de26d95637fd1d08a973bc56800deee5b9351f98ff5df1168b4d3f27bbdcb792a9e"' }>
                                            <li class="link">
                                                <a href="controllers/UserController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UserController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-UsersModule-1937c5fe718f680bf589be1e11003bb8ef0276e2f4d30386e434e2bc71452de26d95637fd1d08a973bc56800deee5b9351f98ff5df1168b4d3f27bbdcb792a9e"' : 'data-bs-target="#xs-injectables-links-module-UsersModule-1937c5fe718f680bf589be1e11003bb8ef0276e2f4d30386e434e2bc71452de26d95637fd1d08a973bc56800deee5b9351f98ff5df1168b4d3f27bbdcb792a9e"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-UsersModule-1937c5fe718f680bf589be1e11003bb8ef0276e2f4d30386e434e2bc71452de26d95637fd1d08a973bc56800deee5b9351f98ff5df1168b4d3f27bbdcb792a9e"' :
                                        'id="xs-injectables-links-module-UsersModule-1937c5fe718f680bf589be1e11003bb8ef0276e2f4d30386e434e2bc71452de26d95637fd1d08a973bc56800deee5b9351f98ff5df1168b4d3f27bbdcb792a9e"' }>
                                        <li class="link">
                                            <a href="injectables/UserService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UserService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                </ul>
                </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#controllers-links"' :
                                'data-bs-target="#xs-controllers-links"' }>
                                <span class="icon ion-md-swap"></span>
                                <span>Controllers</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="controllers-links"' : 'id="xs-controllers-links"' }>
                                <li class="link">
                                    <a href="controllers/AppController.html" data-type="entity-link" >AppController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/AuthController.html" data-type="entity-link" >AuthController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/PostsController.html" data-type="entity-link" >PostsController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/UserController.html" data-type="entity-link" >UserController</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/CreatePostDto.html" data-type="entity-link" >CreatePostDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreatePostMetaOptionDto.html" data-type="entity-link" >CreatePostMetaOptionDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateUserDto.html" data-type="entity-link" >CreateUserDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/getUserParamDto.html" data-type="entity-link" >getUserParamDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/patchPostDto.html" data-type="entity-link" >patchPostDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/PatchUserDto.html" data-type="entity-link" >PatchUserDto</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/AppService.html" data-type="entity-link" >AppService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AuthService.html" data-type="entity-link" >AuthService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/PostsService.html" data-type="entity-link" >PostsService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/UserService.html" data-type="entity-link" >UserService</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/enumerations.html" data-type="entity-link">Enums</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});